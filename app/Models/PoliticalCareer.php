<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\PoliticalCareerFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $profile_id
 * @property string $position
 * @property string $institution
 * @property string $period
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * 
 * @property-read Profile $profile
 */
#[Fillable(['profile_id', 'position', 'institution', 'period', 'sort_order'])]
class PoliticalCareer extends Model
{
    /** @use HasFactory<PoliticalCareerFactory> */
    use HasFactory;

    /**
     * @return BelongsTo<Profile, $this>
     */
    public function profile(): BelongsTo
    {
        return $this->belongsTo(Profile::class);
    }
}
