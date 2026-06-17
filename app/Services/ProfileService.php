<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Profile;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class ProfileService
{
    /**
     * Get the first profile or return a new instance.
     */
    public function getProfile(): Profile
    {
        return Profile::with(['educations', 'organizations', 'politicalCareers'])->first()
            ?? new Profile();
    }

    /**
     * Update or create the profile record.
     */
    public function updateProfile(Profile $profile, array $data): Profile
    {
        if (isset($data['photo']) && $data['photo'] instanceof UploadedFile) {
            if ($profile->photo) {
                Storage::disk('public')->delete($profile->photo);
            }
            $data['photo'] = $data['photo']->store('profiles', 'public');
        } else {
            // Keep existing photo if not updated
            unset($data['photo']);
        }

        if ($profile->exists) {
            $profile->update($data);
        } else {
            $profile = Profile::create($data);
        }

        return $profile->fresh();
    }

    /**
     * Delete the profile photo file.
     */
    public function deletePhoto(Profile $profile): void
    {
        if ($profile->photo) {
            Storage::disk('public')->delete($profile->photo);
            $profile->update(['photo' => null]);
        }
    }
}
