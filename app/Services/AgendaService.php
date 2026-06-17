<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Agenda;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AgendaService
{
    /**
     * Get paginated agendas.
     */
    public function getPaginated(int $perPage = 10, ?string $search = null): LengthAwarePaginator
    {
        $query = Agenda::latest('date');

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        return $query->paginate($perPage)->withQueryString();
    }

    /**
     * Store a new agenda.
     */
    public function store(array $data): Agenda
    {
        return Agenda::create($data);
    }

    /**
     * Update an agenda.
     */
    public function update(Agenda $agenda, array $data): Agenda
    {
        $agenda->update($data);

        return $agenda->fresh();
    }

    /**
     * Delete an agenda.
     */
    public function delete(Agenda $agenda): void
    {
        $agenda->delete();
    }
}
