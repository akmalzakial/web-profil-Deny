<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProgramRequest;
use App\Http\Requests\Admin\UpdateProgramRequest;
use App\Models\Program;
use App\Services\ProgramService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProgramController extends Controller
{
    public function __construct(
        protected ProgramService $programService
    ) {}

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        // Accept string or null
        $programs = $this->programService->getPaginated(10, is_string($search) ? $search : null);

        return Inertia::render('admin/program/index', [
            'programs' => $programs,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProgramRequest $request): RedirectResponse
    {
        $this->programService->store($request->validated());

        return redirect()->route('admin.program.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Program kerja berhasil ditambahkan.',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProgramRequest $request, Program $program): RedirectResponse
    {
        $this->programService->update($program, $request->validated());

        return redirect()->route('admin.program.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Program kerja berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Program $program): RedirectResponse
    {
        $this->programService->delete($program);

        return redirect()->route('admin.program.index')->with([
            'flash_type' => 'success',
            'flash_message' => 'Program kerja berhasil dihapus.',
        ]);
    }
}
