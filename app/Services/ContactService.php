<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Contact;

class ContactService
{
    /**
     * Get the contact information record.
     */
    public function getContact(): Contact
    {
        return Contact::first() ?? new Contact();
    }

    /**
     * Update the contact information record.
     */
    public function updateContact(array $data): Contact
    {
        $contact = Contact::first();

        if ($contact) {
            $contact->update($data);
        } else {
            $contact = Contact::create($data);
        }

        return $contact->fresh();
    }
}
