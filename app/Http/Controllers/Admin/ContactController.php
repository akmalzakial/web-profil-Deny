<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateContactRequest;
use App\Services\ContactService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function __construct(
        protected ContactService $contactService
    ) {}

    /**
     * Display the contact form.
     */
    public function index(): Response
    {
        $contact = $this->contactService->getContact();

        return Inertia::render('admin/contact/index', [
            'contact' => $contact,
        ]);
    }

    /**
     * Update the contact details.
     */
    public function update(UpdateContactRequest $request): RedirectResponse
    {
        $this->contactService->updateContact($request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Informasi kontak berhasil diperbarui.',
        ]);
    }
}
