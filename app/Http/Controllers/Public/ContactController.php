<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use App\Models\Setting;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    /**
     * Show the public contact page.
     */
    public function index(): Response
    {
        $contact = Contact::first() ?? new Contact();
        $socials = Setting::where('group', 'social_media')->pluck('value', 'key')->toArray();

        return Inertia::render('public/contact', [
            'contact' => $contact,
            'socials' => $socials,
        ]);
    }
}
