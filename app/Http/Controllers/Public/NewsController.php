<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    /**
     * Display a listing of published news.
     */
    public function index(Request $request): Response
    {
        $search = $request->input('search');

        $query = News::published()->latest('published_at');

        if ($search && is_string($search)) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('content', 'like', "%{$search}%");
            });
        }

        $news = $query->paginate(9)->withQueryString();

        return Inertia::render('public/news/index', [
            'news' => $news,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Display the specified news article.
     */
    public function show(News $news): Response
    {
        // Check if article is published
        if ($news->status !== 'published' || ($news->published_at && $news->published_at->isFuture())) {
            abort(404);
        }

        $latestNews = News::published()
            ->where('id', '!=', $news->id)
            ->latest('published_at')
            ->take(5)
            ->get();

        return Inertia::render('public/news/show', [
            'news' => $news,
            'latestNews' => $latestNews,
        ]);
    }
}
