<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\PoliticalCareer;
use App\Models\Profile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PoliticalCareer>
 */
class PoliticalCareerFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<PoliticalCareer>
     */
    protected $model = PoliticalCareer::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $yearStart = fake()->randomElement([2004, 2009, 2014, 2019]);
        $yearEnd = $yearStart + 5;

        return [
            'profile_id' => Profile::factory(),
            'position' => fake()->randomElement(['Anggota DPRD', 'Ketua Komisi', 'Fungsionaris Partai']),
            'institution' => fake()->randomElement(['DPRD Provinsi', 'DPRD Kabupaten/Kota', 'DPD Partai']),
            'period' => "$yearStart - $yearEnd",
            'sort_order' => 0,
        ];
    }
}
