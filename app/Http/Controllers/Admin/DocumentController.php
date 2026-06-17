<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreDocumentRequest;
use App\Http\Requests\Admin\UpdateDocumentRequest;
use App\Models\Document;
use App\Services\DocumentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    public function __construct(
        protected DocumentService $documentService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $category = $request->input('category');

        $documents = $this->documentService->getPaginated(
            10,
            is_string($search) ? $search : null,
            is_string($category) ? $category : null
        );

        return Inertia::render('admin/document/index', [
            'documents' => $documents,
            'filters' => $request->only(['search', 'category']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreDocumentRequest $request): RedirectResponse
    {
        $this->documentService->store($request->validated());

        return redirect()->route('admin.document.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Dokumen berhasil ditambahkan.',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateDocumentRequest $request, Document $document): RedirectResponse
    {
        $this->documentService->update($document, $request->validated());

        return redirect()->route('admin.document.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Dokumen berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Document $document): RedirectResponse
    {
        $this->documentService->delete($document);

        return redirect()->route('admin.document.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Dokumen berhasil dihapus.',
        ]);
    }
}
