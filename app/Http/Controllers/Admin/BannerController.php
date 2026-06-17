<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBannerRequest;
use App\Http\Requests\Admin\UpdateBannerRequest;
use App\Models\Banner;
use App\Services\BannerService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class BannerController extends Controller
{
    public function __construct(
        protected BannerService $bannerService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $banners = $this->bannerService->getAll();

        return Inertia::render('admin/banner/index', [
            'banners' => $banners,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBannerRequest $request): RedirectResponse
    {
        $this->bannerService->store($request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Banner berhasil ditambahkan.',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateBannerRequest $request, Banner $banner): RedirectResponse
    {
        $this->bannerService->update($banner, $request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Banner berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Banner $banner): RedirectResponse
    {
        $this->bannerService->delete($banner);

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Banner berhasil dihapus.',
        ]);
    }

    /**
     * Toggle the active status of the banner.
     */
    public function toggleActive(Banner $banner): RedirectResponse
    {
        $this->bannerService->toggleActive($banner);

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Status aktif banner berhasil diperbarui.',
        ]);
    }
}
