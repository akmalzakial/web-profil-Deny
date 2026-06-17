<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreAspirationRequest;
use App\Models\Aspiration;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class AspirationController extends Controller
{
    /**
     * Show the aspiration submission form.
     */
    public function index(): Response
    {
        return Inertia::render('public/aspiration');
    }

    /**
     * Store a public aspiration submission.
     */
    public function store(StoreAspirationRequest $request): RedirectResponse
    {
        Aspiration::create($request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Aspirasi Anda berhasil dikirim. Terima kasih atas partisipasi Anda.',
        ]);
    }
}
