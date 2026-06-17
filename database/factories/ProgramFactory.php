<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Program;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Program>
 */
class ProgramFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Program>
     */
    protected $model = Program::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(4),
            'thumbnail' => 'programs/program-' . fake()->numberBetween(1, 6) . '.jpg',
            'description' => fake()->paragraphs(3, true),
            'is_active' => true,
            'sort_order' => 0,
        ];
    }
}
