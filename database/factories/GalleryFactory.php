<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Gallery;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Gallery>
 */
class GalleryFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Gallery>
     */
    protected $model = Gallery::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = fake()->randomElement(['image', 'video']);
        $file = $type === 'image'
            ? 'galleries/gallery-' . fake()->numberBetween(1, 8) . '.jpg'
            : fake()->randomElement([
                'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'https://www.youtube.com/watch?v=9bZkp7q19f0',
                'https://www.youtube.com/watch?v=kJQP7kiw5Fk'
            ]);

        return [
            'title' => fake()->sentence(4),
            'type' => $type,
            'file' => $file,
            'description' => fake()->paragraph(),
            'is_active' => true,
        ];
    }
}
