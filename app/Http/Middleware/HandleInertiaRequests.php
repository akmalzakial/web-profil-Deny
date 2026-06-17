<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'flash' => [
                'type' => $request->session()->get('flash_type', 'success'),
                'message' => $request->session()->get('flash_message'),
            ],
            'newAspirationCount' => fn () => $request->user()?->is_admin
                ? \App\Models\Aspiration::byStatus('new')->count()
                : 0,
            'settings' => [
                'site_name' => \App\Models\Setting::get('site_name', 'Website Profil Anggota DPRD'),
                'site_description' => \App\Models\Setting::get('site_description', ''),
                'footer_text' => \App\Models\Setting::get('footer_text', '© 2026 DPRD. All rights reserved.'),
            ],
            'socials' => [
                'facebook' => \App\Models\Setting::get('facebook', ''),
                'instagram' => \App\Models\Setting::get('instagram', ''),
                'tiktok' => \App\Models\Setting::get('tiktok', ''),
                'youtube' => \App\Models\Setting::get('youtube', ''),
                'twitter' => \App\Models\Setting::get('twitter', ''),
            ],
            'contact' => \App\Models\Contact::first() ?? new \App\Models\Contact(),
        ];
    }
}
