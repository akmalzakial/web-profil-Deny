<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\News;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class NewsService
{
    /**
     * Get paginated news with search and status filtering.
     */
    public function getPaginated(int $perPage = 10, ?string $search = null, ?string $status = null): LengthAwarePaginator
    {
        $query = News::latest();

        if ($status) {
            $query->where('status', $status);
        }

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('content', 'like', "%{$search}%");
            });
        }

        return $query->paginate($perPage)->withQueryString();
    }

    /**
     * Store a new news article.
     */
    public function store(array $data): News
    {
        if (isset($data['thumbnail']) && $data['thumbnail'] instanceof UploadedFile) {
            $data['thumbnail'] = $data['thumbnail']->store('news', 'public');
        }

        if (! isset($data['slug']) || empty($data['slug'])) {
            $data['slug'] = $this->generateUniqueSlug($data['title']);
        } else {
            $data['slug'] = Str::slug($data['slug']);
        }

        if ($data['status'] === 'published' && ! isset($data['published_at'])) {
            $data['published_at'] = Carbon::now();
        }

        return News::create($data);
    }

    /**
     * Update a news article.
     */
    public function update(News $news, array $data): News
    {
        if (isset($data['thumbnail']) && $data['thumbnail'] instanceof UploadedFile) {
            if ($news->thumbnail) {
                Storage::disk('public')->delete($news->thumbnail);
            }
            $data['thumbnail'] = $data['thumbnail']->store('news', 'public');
        } else {
            unset($data['thumbnail']);
        }

        if (isset($data['title']) && $data['title'] !== $news->title && (! isset($data['slug']) || empty($data['slug']))) {
            $data['slug'] = $this->generateUniqueSlug($data['title'], $news->id);
        } elseif (isset($data['slug'])) {
            $data['slug'] = Str::slug($data['slug']);
        }

        if (isset($data['status'])) {
            if ($data['status'] === 'published' && ! $news->published_at) {
                $data['published_at'] = Carbon::now();
            } elseif ($data['status'] === 'draft') {
                $data['published_at'] = null;
            }
        }

        $news->update($data);

        return $news->fresh();
    }

    /**
     * Delete a news article.
     */
    public function delete(News $news): void
    {
        if ($news->isForceDeleting() && $news->thumbnail) {
            Storage::disk('public')->delete($news->thumbnail);
        }

        $news->delete();
    }

    /**
     * Toggle status between draft and published.
     */
    public function toggleStatus(News $news): News
    {
        if ($news->status === 'published') {
            $news->update([
                'status' => 'draft',
                'published_at' => null,
            ]);
        } else {
            $news->update([
                'status' => 'published',
                'published_at' => Carbon::now(),
            ]);
        }

        return $news->fresh();
    }

    /**
     * Generate a unique slug for news articles.
     */
    protected function generateUniqueSlug(string $title, ?int $excludeId = null): string
    {
        $slug = Str::slug($title);
        $originalSlug = $slug;
        $count = 1;

        while (true) {
            $query = News::where('slug', $slug);
            if ($excludeId) {
                $query->where('id', '!=', $excludeId);
            }

            if (! $query->exists()) {
                return $slug;
            }

            $slug = $originalSlug . '-' . $count;
            $count++;
        }
    }
}
