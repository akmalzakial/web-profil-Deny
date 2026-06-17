<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Gallery;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class GalleryService
{
    /**
     * Get paginated gallery items with search and type filters.
     */
    public function getPaginated(int $perPage = 12, ?string $search = null, ?string $type = null): LengthAwarePaginator
    {
        $query = Gallery::latest();

        if ($type) {
            $query->where('type', $type);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        return $query->paginate($perPage)->withQueryString();
    }

    /**
     * Store a new gallery item.
     */
    public function store(array $data): Gallery
    {
        if ($data['type'] === 'image' && isset($data['file']) && $data['file'] instanceof UploadedFile) {
            $data['file'] = $data['file']->store('galleries', 'public');
        }

        return Gallery::create($data);
    }

    /**
     * Update an existing gallery item.
     */
    public function update(Gallery $gallery, array $data): Gallery
    {
        if ($data['type'] === 'image' && isset($data['file']) && $data['file'] instanceof UploadedFile) {
            if ($gallery->type === 'image' && $gallery->file) {
                Storage::disk('public')->delete($gallery->file);
            }
            $data['file'] = $data['file']->store('galleries', 'public');
        } elseif ($data['type'] === 'video') {
            // If it was an image previously, delete the old file
            if ($gallery->type === 'image' && $gallery->file) {
                Storage::disk('public')->delete($gallery->file);
            }
        } else {
            // Keep the old file if it wasn't replaced
            unset($data['file']);
        }

        $gallery->update($data);

        return $gallery->fresh();
    }

    /**
     * Delete a gallery item.
     */
    public function delete(Gallery $gallery): void
    {
        if ($gallery->isForceDeleting() && $gallery->type === 'image' && $gallery->file) {
            Storage::disk('public')->delete($gallery->file);
        }

        $gallery->delete();
    }
}
