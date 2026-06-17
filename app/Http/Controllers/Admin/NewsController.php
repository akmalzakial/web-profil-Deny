<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreNewsRequest;
use App\Http\Requests\Admin\UpdateNewsRequest;
use App\Models\News;
use App\Services\NewsService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function __construct(
        protected NewsService $newsService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $status = $request->input('status');

        $news = $this->newsService->getPaginated(
            10,
            is_string($search) ? $search : null,
            is_string($status) ? $status : null
        );

        return Inertia::render('admin/news/index', [
            'news' => $news,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/news/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreNewsRequest $request): RedirectResponse
    {
        $this->newsService->store($request->validated());

        return redirect()->route('admin.news.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Berita berhasil ditambahkan.',
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(News $news): Response
    {
        return Inertia::render('admin/news/edit', [
            'news' => $news,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateNewsRequest $request, News $news): RedirectResponse
    {
        $this->newsService->update($news, $request->validated());

        return redirect()->route('admin.news.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Berita berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(News $news): RedirectResponse
    {
        $this->newsService->delete($news);

        return redirect()->route('admin.news.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Berita berhasil dihapus.',
        ]);
    }

    /**
     * Toggle the news article status.
     */
    public function toggleStatus(News $news): RedirectResponse
    {
        $this->newsService->toggleStatus($news);

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Status publikasi berita berhasil diperbarui.',
        ]);
    }
}
