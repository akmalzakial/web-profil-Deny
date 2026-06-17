<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreGalleryRequest;
use App\Http\Requests\Admin\UpdateGalleryRequest;
use App\Models\Gallery;
use App\Services\GalleryService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    public function __construct(
        protected GalleryService $galleryService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $type = $request->input('type');

        $galleries = $this->galleryService->getPaginated(
            12,
            is_string($search) ? $search : null,
            is_string($type) ? $type : null
        );

        return Inertia::render('admin/gallery/index', [
            'galleries' => $galleries,
            'filters' => $request->only(['search', 'type']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreGalleryRequest $request): RedirectResponse
    {
        $this->galleryService->store($request->validated());

        return redirect()->route('admin.gallery.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Item galeri berhasil ditambahkan.',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateGalleryRequest $request, Gallery $gallery): RedirectResponse
    {
        $this->galleryService->update($gallery, $request->validated());

        return redirect()->route('admin.gallery.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Item galeri berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Gallery $gallery): RedirectResponse
    {
        $this->galleryService->delete($gallery);

        return redirect()->route('admin.gallery.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Item galeri berhasil dihapus.',
        ]);
    }
}
