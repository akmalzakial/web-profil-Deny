<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Setting;

class SettingService
{
    /**
     * Get settings in a group as key-value pairs.
     */
    public function getByGroup(string $group): array
    {
        return Setting::where('group', $group)->pluck('value', 'key')->toArray();
    }

    /**
     * Update a batch of settings.
     */
    public function updateBatch(array $settings, string $group = 'general'): void
    {
        foreach ($settings as $key => $value) {
            Setting::set($key, $value, $group);
        }
    }
}
