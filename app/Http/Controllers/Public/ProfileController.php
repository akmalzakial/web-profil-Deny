<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Show the member profile page.
     */
    public function index(): Response
    {
        $profile = Profile::with(['educations', 'organizations', 'politicalCareers'])->first();

        return Inertia::render('public/profile', [
            'profile' => $profile,
        ]);
    }
}
