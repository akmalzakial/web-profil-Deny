<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Agenda;
use App\Models\Aspiration;
use App\Models\Document;
use App\Models\Gallery;
use App\Models\News;
use App\Models\Program;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Show the admin dashboard.
     */
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'total_news' => News::count(),
                'total_galleries' => Gallery::count(),
                'total_programs' => Program::count(),
                'total_aspirations' => Aspiration::count(),
                'total_documents' => Document::count(),
                'new_aspirations' => Aspiration::byStatus('new')->count(),
            ],
            'recentNews' => News::latest()->take(5)->get(),
            'recentAspirations' => Aspiration::byStatus('new')->latest()->take(5)->get(),
            'upcomingAgendas' => Agenda::active()->upcoming()->orderBy('date')->take(5)->get(),
        ]);
    }
}
