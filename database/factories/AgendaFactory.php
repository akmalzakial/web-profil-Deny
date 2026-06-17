<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Agenda;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Agenda>
 */
class AgendaFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Agenda>
     */
    protected $model = Agenda::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(5),
            'location' => fake()->address(),
            'date' => fake()->dateTimeBetween('-1 month', '+2 months')->format('Y-m-d'),
            'time' => fake()->time('H:i'),
            'description' => fake()->paragraph(),
            'is_active' => true,
        ];
    }
}
