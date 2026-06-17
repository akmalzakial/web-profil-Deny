<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Agenda;
use Inertia\Inertia;
use Inertia\Response;

class AgendaController extends Controller
{
    /**
     * Display active agendas divided into upcoming and past categories.
     */
    public function index(): Response
    {
        $upcomingAgendas = Agenda::active()
            ->upcoming()
            ->orderBy('date', 'asc')
            ->get();

        $pastAgendas = Agenda::active()
            ->past()
            ->orderBy('date', 'desc')
            ->take(15) // limit past agendas for performance
            ->get();

        return Inertia::render('public/agenda', [
            'upcomingAgendas' => $upcomingAgendas,
            'pastAgendas' => $pastAgendas,
        ]);
    }
}
