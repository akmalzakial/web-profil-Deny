<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\ContactFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string|null $phone
 * @property string|null $email
 * @property string|null $address
 * @property string|null $maps_embed
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['phone', 'email', 'address', 'maps_embed'])]
class Contact extends Model
{
    /** @use HasFactory<ContactFactory> */
    use HasFactory;
}
