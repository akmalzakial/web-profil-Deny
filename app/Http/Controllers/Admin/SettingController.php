<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\SettingService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function __construct(
        protected SettingService $settingService
    ) {}

    /**
     * Display the settings form.
     */
    public function index(): Response
    {
        return Inertia::render('admin/settings/index', [
            'general' => $this->settingService->getByGroup('general'),
            'socialMedia' => $this->settingService->getByGroup('social_media'),
        ]);
    }

    /**
     * Update the settings in batch.
     */
    public function update(Request $request): RedirectResponse
    {
        $group = $request->input('group', 'general');

        if ($group === 'general') {
            $data = $request->validate([
                'settings.site_name' => ['required', 'string', 'max:255'],
                'settings.site_description' => ['nullable', 'string'],
                'settings.footer_text' => ['nullable', 'string'],
            ]);
            $this->settingService->updateBatch($data['settings'], 'general');
        } elseif ($group === 'social_media') {
            $data = $request->validate([
                'settings.facebook' => ['nullable', 'url', 'max:255'],
                'settings.instagram' => ['nullable', 'url', 'max:255'],
                'settings.tiktok' => ['nullable', 'url', 'max:255'],
                'settings.youtube' => ['nullable', 'url', 'max:255'],
                'settings.twitter' => ['nullable', 'url', 'max:255'],
            ]);
            $this->settingService->updateBatch($data['settings'], 'social_media');
        }

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Pengaturan berhasil diperbarui.',
        ]);
    }
}
