<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Inertia\Inertia;
use Inertia\Response;

class ProgramController extends Controller
{
    /**
     * Display a listing of active programs.
     */
    public function index(): Response
    {
        $programs = Program::active()
            ->ordered()
            ->paginate(9);

        return Inertia::render('public/programs/index', [
            'programs' => $programs,
        ]);
    }

    /**
     * Display the specified active program.
     */
    public function show(Program $program): Response
    {
        if (! $program->is_active) {
            abort(404);
        }

        return Inertia::render('public/programs/show', [
            'program' => $program,
        ]);
    }
}
