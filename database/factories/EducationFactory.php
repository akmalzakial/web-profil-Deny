<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Education;
use App\Models\Profile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Education>
 */
class EducationFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Education>
     */
    protected $model = Education::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $yearStart = fake()->numberBetween(1980, 2015);
        $yearEnd = $yearStart + fake()->numberBetween(3, 6);

        return [
            'profile_id' => Profile::factory(),
            'institution' => fake()->company() . ' University',
            'level' => fake()->randomElement(['SD', 'SMP', 'SMA', 'S1', 'S2', 'S3']),
            'year_start' => (string) $yearStart,
            'year_end' => (string) $yearEnd,
            'sort_order' => 0,
        ];
    }
}
