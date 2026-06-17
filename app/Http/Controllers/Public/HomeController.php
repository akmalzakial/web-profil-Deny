<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Gallery;
use App\Models\News;
use App\Models\Profile;
use App\Models\Program;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Show the public home page.
     */
    public function index(): Response
    {
        return Inertia::render('public/home', [
            'banners' => Banner::active()->ordered()->get(),
            'programs' => Program::active()->ordered()->take(6)->get(),
            'galleries' => Gallery::active()->latest()->take(4)->get(),
            'latestNews' => News::published()->latest('published_at')->take(6)->get(),
            'profile' => Profile::first(),
        ]);
    }
}
