<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Profile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Profile>
 */
class ProfileFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Profile>
     */
    protected $model = Profile::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'photo' => null,
            'position' => fake()->randomElement(['Ketua DPRD', 'Wakil Ketua DPRD', 'Ketua Komisi I', 'Anggota DPRD']),
            'party' => fake()->randomElement(['Partai Demokrasi', 'Partai Keadilan', 'Partai Persatuan', 'Partai Pembangunan']),
            'biography' => fake()->paragraphs(3, true),
            'vision' => fake()->paragraph(),
            'mission' => fake()->paragraph(),
        ];
    }
}
