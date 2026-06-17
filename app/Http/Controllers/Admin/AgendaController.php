<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreAgendaRequest;
use App\Http\Requests\Admin\UpdateAgendaRequest;
use App\Models\Agenda;
use App\Services\AgendaService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AgendaController extends Controller
{
    public function __construct(
        protected AgendaService $agendaService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $agendas = $this->agendaService->getPaginated(10, is_string($search) ? $search : null);

        return Inertia::render('admin/agenda/index', [
            'agendas' => $agendas,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/agenda/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreAgendaRequest $request): RedirectResponse
    {
        $this->agendaService->store($request->validated());

        return redirect()->route('admin.agenda.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Agenda berhasil ditambahkan.',
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Agenda $agenda): Response
    {
        return Inertia::render('admin/agenda/edit', [
            'agenda' => $agenda,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateAgendaRequest $request, Agenda $agenda): RedirectResponse
    {
        $this->agendaService->update($agenda, $request->validated());

        return redirect()->route('admin.agenda.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Agenda berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Agenda $agenda): RedirectResponse
    {
        $this->agendaService->delete($agenda);

        return redirect()->route('admin.agenda.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Agenda berhasil dihapus.',
        ]);
    }
}
