<?php

declare(strict_types=1);

namespace App\Models;

use Database\Factories\ProfileFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string|null $photo
 * @property string $position
 * @property string $party
 * @property string|null $biography
 * @property string|null $vision
 * @property string|null $mission
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * 
 * @property-read \Illuminate\Database\Eloquent\Collection<int, Education> $educations
 * @property-read \Illuminate\Database\Eloquent\Collection<int, Organization> $organizations
 * @property-read \Illuminate\Database\Eloquent\Collection<int, PoliticalCareer> $politicalCareers
 */
#[Fillable(['name', 'photo', 'position', 'party', 'biography', 'vision', 'mission', 'birth_place', 'birth_date', 'period', 'dapil', 'positions'])]
class Profile extends Model
{
    /** @use HasFactory<ProfileFactory> */
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'positions' => 'array',
            'birth_date' => 'date',
        ];
    }

    /**
     * @return HasMany<Education, $this>
     */
    public function educations(): HasMany
    {
        return $this->hasMany(Education::class)->orderBy('sort_order');
    }

    /**
     * @return HasMany<Organization, $this>
     */
    public function organizations(): HasMany
    {
        return $this->hasMany(Organization::class)->orderBy('sort_order');
    }

    /**
     * @return HasMany<PoliticalCareer, $this>
     */
    public function politicalCareers(): HasMany
    {
        return $this->hasMany(PoliticalCareer::class)->orderBy('sort_order');
    }
}
