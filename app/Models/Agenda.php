<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\AgendaFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $title
 * @property string $location
 * @property Carbon $date
 * @property string|null $time
 * @property string|null $description
 * @property bool $is_active
 * @property Carbon|null $deleted_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * 
 * @method static Builder active()
 * @method static Builder upcoming()
 * @method static Builder past()
 */
#[Fillable(['title', 'location', 'date', 'time', 'description', 'is_active'])]
class Agenda extends Model
{
    /** @use HasFactory<AgendaFactory> */
    use HasFactory, SoftDeletes;

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'date' => 'date',
        'is_active' => 'boolean',
    ];

    /**
     * @param Builder<Agenda> $query
     * @return Builder<Agenda>
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * @param Builder<Agenda> $query
     * @return Builder<Agenda>
     */
    public function scopeUpcoming(Builder $query): Builder
    {
        return $query->where('date', '>=', Carbon::today());
    }

    /**
     * @param Builder<Agenda> $query
     * @return Builder<Agenda>
     */
    public function scopePast(Builder $query): Builder
    {
        return $query->where('date', '<', Carbon::today());
    }
}
