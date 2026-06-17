<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Document;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class DocumentService
{
    /**
     * Get paginated documents.
     */
    public function getPaginated(int $perPage = 10, ?string $search = null, ?string $category = null, bool $onlyPublic = false): LengthAwarePaginator
    {
        $query = Document::latest();

        if ($onlyPublic) {
            $query->public();
        }

        if ($category) {
            $query->where('category', $category);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('category', 'like', "%{$search}%");
            });
        }

        return $query->paginate($perPage)->withQueryString();
    }

    /**
     * Store a new document.
     */
    public function store(array $data): Document
    {
        if (isset($data['file']) && $data['file'] instanceof UploadedFile) {
            $data['file_size'] = $data['file']->getSize();
            $data['file'] = $data['file']->store('documents', 'public');
        }

        return Document::create($data);
    }

    /**
     * Update an existing document.
     */
    public function update(Document $document, array $data): Document
    {
        if (isset($data['file']) && $data['file'] instanceof UploadedFile) {
            if ($document->file) {
                Storage::disk('public')->delete($document->file);
            }
            $data['file_size'] = $data['file']->getSize();
            $data['file'] = $data['file']->store('documents', 'public');
        } else {
            unset($data['file']);
        }

        $document->update($data);

        return $document->fresh();
    }

    /**
     * Delete a document.
     */
    public function delete(Document $document): void
    {
        if ($document->isForceDeleting() && $document->file) {
            Storage::disk('public')->delete($document->file);
        }

        $document->delete();
    }

    /**
     * Increment the download counter for a document.
     */
    public function incrementDownload(Document $document): void
    {
        $document->increment('download_count');
    }
}
