<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Gallery;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    /**
     * Display a listing of active gallery items.
     */
    public function index(Request $request): Response
    {
        $type = $request->input('type');

        $query = Gallery::active()->latest();

        if ($type && is_string($type) && in_array($type, ['image', 'video'])) {
            $query->where('type', $type);
        }

        $galleries = $query->paginate(12)->withQueryString();

        return Inertia::render('public/gallery', [
            'galleries' => $galleries,
            'filters' => $request->only(['type']),
        ]);
    }
}
