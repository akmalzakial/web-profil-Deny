<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Banner;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;

class BannerService
{
    /**
     * Get all banners ordered by sort_order.
     * 
     * @return Collection<int, Banner>
     */
    public function getAll(): Collection
    {
        return Banner::ordered()->get();
    }

    /**
     * Store a new banner.
     */
    public function store(array $data): Banner
    {
        if (isset($data['image']) && $data['image'] instanceof UploadedFile) {
            $data['image'] = $data['image']->store('banners', 'public');
        }

        // Set default sort order
        if (! isset($data['sort_order'])) {
            $data['sort_order'] = (Banner::max('sort_order') ?? 0) + 1;
        }

        return Banner::create($data);
    }

    /**
     * Update an existing banner.
     */
    public function update(Banner $banner, array $data): Banner
    {
        if (isset($data['image']) && $data['image'] instanceof UploadedFile) {
            if ($banner->image) {
                Storage::disk('public')->delete($banner->image);
            }
            $data['image'] = $data['image']->store('banners', 'public');
        } else {
            unset($data['image']);
        }

        $banner->update($data);

        return $banner->fresh();
    }

    /**
     * Delete a banner.
     */
    public function delete(Banner $banner): void
    {
        if ($banner->image) {
            Storage::disk('public')->delete($banner->image);
        }

        $banner->delete();
    }

    /**
     * Toggle the active state of a banner.
     */
    public function toggleActive(Banner $banner): Banner
    {
        $banner->update([
            'is_active' => ! $banner->is_active,
        ]);

        return $banner->fresh();
    }
}
