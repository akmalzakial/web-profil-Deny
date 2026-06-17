<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Banner;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Banner>
 */
class BannerFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Banner>
     */
    protected $model = Banner::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'image' => 'banners/banner-' . fake()->numberBetween(1, 3) . '.jpg',
            'title' => fake()->sentence(4),
            'subtitle' => fake()->sentence(8),
            'is_active' => true,
            'sort_order' => 0,
        ];
    }
}
