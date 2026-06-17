<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateProfileRequest;
use App\Services\ProfileService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function __construct(
        protected ProfileService $profileService
    ) {}

    /**
     * Show the profile edit form.
     */
    public function index(): Response
    {
        $profile = $this->profileService->getProfile();

        return Inertia::render('admin/profile/index', [
            'profile' => $profile,
        ]);
    }

    /**
     * Create or update the profile details.
     */
    public function update(UpdateProfileRequest $request): RedirectResponse
    {
        $profile = $this->profileService->getProfile();
        $this->profileService->updateProfile($profile, $request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Profil berhasil diperbarui.',
        ]);
    }

    /**
     * Delete the profile photo.
     */
    public function deletePhoto(): RedirectResponse
    {
        $profile = $this->profileService->getProfile();
        $this->profileService->deletePhoto($profile);

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Foto profil berhasil dihapus.',
        ]);
    }
}
