<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Aspiration;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Aspiration>
 */
class AspirationFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Aspiration>
     */
    protected $model = Aspiration::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = fake()->randomElement(['new', 'processing', 'completed']);

        return [
            'name' => fake()->name(),
            'email' => fake()->safeEmail(),
            'phone' => fake()->phoneNumber(),
            'title' => fake()->sentence(5),
            'message' => fake()->paragraph(3),
            'status' => $status,
            'admin_notes' => $status !== 'new' ? fake()->sentence() : null,
            'read_at' => $status !== 'new' ? fake()->dateTimeBetween('-1 month') : null,
        ];
    }
}
