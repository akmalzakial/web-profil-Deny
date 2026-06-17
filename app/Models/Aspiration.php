<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\AspirationFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string|null $phone
 * @property string $title
 * @property string $message
 * @property string $status
 * @property string|null $admin_notes
 * @property Carbon|null $read_at
 * @property Carbon|null $deleted_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * 
 * @method static Builder byStatus(string $status)
 */
#[Fillable(['name', 'email', 'phone', 'title', 'message', 'status', 'admin_notes', 'read_at'])]
class Aspiration extends Model
{
    /** @use HasFactory<AspirationFactory> */
    use HasFactory, SoftDeletes;

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'read_at' => 'datetime',
    ];

    /**
     * @param Builder<Aspiration> $query
     * @param string $status
     * @return Builder<Aspiration>
     */
    public function scopeByStatus(Builder $query, string $status): Builder
    {
        return $query->where('status', $status);
    }
}
