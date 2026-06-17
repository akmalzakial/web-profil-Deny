<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Document;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Document>
 */
class DocumentFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Document>
     */
    protected $model = Document::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(4) . ' PDF',
            'category' => fake()->randomElement(['Laporan', 'Peraturan', 'Pengumuman', 'Lainnya']),
            'file' => 'documents/document-' . fake()->numberBetween(1, 5) . '.pdf',
            'file_size' => fake()->numberBetween(102400, 5242880), // 100KB to 5MB
            'download_count' => fake()->numberBetween(0, 150),
            'status' => 'public',
        ];
    }
}
