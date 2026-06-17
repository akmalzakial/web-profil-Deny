<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Program;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class ProgramService
{
    /**
     * Get paginated programs with search filtering.
     */
    public function getPaginated(int $perPage = 10, ?string $search = null): LengthAwarePaginator
    {
        $query = Program::ordered();

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        return $query->paginate($perPage)->withQueryString();
    }

    /**
     * Store a new program.
     */
    public function store(array $data): Program
    {
        if (isset($data['thumbnail']) && $data['thumbnail'] instanceof UploadedFile) {
            $data['thumbnail'] = $data['thumbnail']->store('programs', 'public');
        }

        if (! isset($data['sort_order'])) {
            $data['sort_order'] = (Program::max('sort_order') ?? 0) + 1;
        }

        return Program::create($data);
    }

    /**
     * Update a program.
     */
    public function update(Program $program, array $data): Program
    {
        if (isset($data['thumbnail']) && $data['thumbnail'] instanceof UploadedFile) {
            if ($program->thumbnail) {
                Storage::disk('public')->delete($program->thumbnail);
            }
            $data['thumbnail'] = $data['thumbnail']->store('programs', 'public');
        } else {
            unset($data['thumbnail']);
        }

        $program->update($data);

        return $program->fresh();
    }

    /**
     * Delete a program.
     */
    public function delete(Program $program): void
    {
        // Don't delete physical file immediately on soft delete,
        // or delete it on force deleting. Let's just delete the record.
        // If force deleting, we can delete the image file.
        if ($program->isForceDeleting() && $program->thumbnail) {
            Storage::disk('public')->delete($program->thumbnail);
        }

        $program->delete();
    }
}
