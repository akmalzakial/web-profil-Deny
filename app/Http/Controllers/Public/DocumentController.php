<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Document;
use App\Services\DocumentService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DocumentController extends Controller
{
    public function __construct(
        protected DocumentService $documentService
    ) {}

    /**
     * Display a listing of documents.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $category = $request->input('category');

        $documents = $this->documentService->getPaginated(
            15,
            is_string($search) ? $search : null,
            is_string($category) ? $category : null,
            true
        );

        return Inertia::render('public/documents', [
            'documents' => $documents,
            'filters' => $request->only(['search', 'category']),
        ]);
    }

    /**
     * Download the specified document and increment download count.
     */
    public function download(Document $document): StreamedResponse
    {
        if ($document->status === 'private' && (! auth()->check() || ! auth()->user()->is_admin)) {
            abort(403, 'Unauthorized.');
        }

        $this->documentService->incrementDownload($document);

        // Strip "public/" from path if stored with storage prefix, or use path as is.
        // Since we stored with store('documents', 'public'), the path saved is "documents/filename.pdf".
        // Storage::disk('public')->download('documents/filename.pdf') will search in public disk.
        return Storage::disk('public')->download(
            $document->file,
            $document->title . '.pdf'
        );
    }
}
