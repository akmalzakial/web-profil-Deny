<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Organization;
use App\Models\Profile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Organization>
 */
class OrganizationFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Organization>
     */
    protected $model = Organization::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $yearStart = fake()->numberBetween(1990, 2020);
        $yearEnd = $yearStart + fake()->numberBetween(2, 5);

        return [
            'profile_id' => Profile::factory(),
            'organization_name' => fake()->randomElement(['HMI', 'PMII', 'GMNI', 'Karang Taruna', 'KNPI', 'KADIN']),
            'position' => fake()->randomElement(['Ketua', 'Wakil Ketua', 'Sekretaris', 'Bendahara', 'Anggota']),
            'year' => "$yearStart - $yearEnd",
            'sort_order' => 0,
        ];
    }
}
