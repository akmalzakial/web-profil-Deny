<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use App\Services\AspirationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AspirationController extends Controller
{
    public function __construct(
        protected AspirationService $aspirationService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $status = $request->input('status');

        $aspirations = $this->aspirationService->getPaginated(
            10,
            is_string($search) ? $search : null,
            is_string($status) ? $status : null
        );

        return Inertia::render('admin/aspiration/index', [
            'aspirations' => $aspirations,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Aspiration $aspiration): Response
    {
        $this->aspirationService->show($aspiration);

        return Inertia::render('admin/aspiration/show', [
            'aspiration' => $aspiration,
        ]);
    }

    /**
     * Update the status and admin notes of the resource.
     */
    public function updateStatus(Request $request, Aspiration $aspiration): RedirectResponse
    {
        $request->validate([
            'status' => ['required', 'string', 'in:new,processing,completed'],
            'admin_notes' => ['nullable', 'string'],
        ]);

        $this->aspirationService->updateStatus(
            $aspiration,
            $request->input('status'),
            $request->input('admin_notes')
        );

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Status aspirasi berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Aspiration $aspiration): RedirectResponse
    {
        $this->aspirationService->delete($aspiration);

        return redirect()->route('admin.aspiration.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Aspirasi berhasil dihapus.',
        ]);
    }
}
