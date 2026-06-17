<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Aspiration;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Carbon;

class AspirationService
{
    /**
     * Get paginated aspirations with search and status filters.
     */
    public function getPaginated(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = Aspiration::latest();

        if ($status) {
            $query->where('status', $status);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('title', 'like', "%{$search}%")
                  ->orWhere('message', 'like', "%{$search}%");
            });
        }

        return $query->paginate($perPage)->withQueryString();
    }

    /**
     * Show an aspiration and mark it as read.
     */
    public function show(Aspiration $aspiration): Aspiration
    {
        if (! $aspiration->read_at) {
            $aspiration->update([
                'read_at' => Carbon::now(),
            ]);
        }

        return $aspiration;
    }

    /**
     * Update the status and admin notes of an aspiration.
     */
    public function updateStatus(Aspiration $aspiration, string $status, ?string $notes = null): Aspiration
    {
        $aspiration->update([
            'status' => $status,
            'admin_notes' => $notes,
        ]);

        return $aspiration->fresh();
    }

    /**
     * Delete an aspiration.
     */
    public function delete(Aspiration $aspiration): void
    {
        $aspiration->delete();
    }
}
