<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class BlogController extends Controller
{
    /**
     * Get published articles with optional category search and pagination.
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Article::query()
            ->where('published', true);

        if (!empty($validated['category'])) {
            $query->where('category', $validated['category']);
        }

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('excerpt', 'like', "%{$search}%")
                    ->orWhere('content', 'like', "%{$search}%");
            });
        }

        $articles = $query
            ->orderByDesc('published_date')
            ->orderByDesc('id')
            ->paginate($validated['per_page'] ?? 12)
            ->withQueryString();

        return response()->json($articles);
    }

    /**
     * Get one published article by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $article = Article::query()
            ->where('slug', $slug)
            ->where('published', true)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $article,
        ]);
    }

    /**
     * Create an article.
     * Protect this route with admin authentication.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'required',
                'string',
                'max:255',
                'alpha_dash',
                'unique:articles,slug',
            ],
            'category' => ['required', 'string', 'max:100'],
            'author' => ['required', 'string', 'max:100'],
            'excerpt' => ['required', 'string', 'max:1000'],
            'content' => ['required', 'string'],
            'published' => ['sometimes', 'boolean'],
            'published_date' => ['sometimes', 'nullable', 'date'],
            'featured_image' => ['sometimes', 'nullable', 'string', 'max:2048'],
        ]);

        $article = Article::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Article created successfully.',
            'data' => $article,
        ], 201);
    }

    /**
     * Update an existing article.
     */
    public function update(Request $request, Article $article): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('articles', 'slug')->ignore($article->id),
            ],
            'category' => ['sometimes', 'required', 'string', 'max:100'],
            'author' => ['sometimes', 'required', 'string', 'max:100'],
            'excerpt' => ['sometimes', 'required', 'string', 'max:1000'],
            'content' => ['sometimes', 'required', 'string'],
            'published' => ['sometimes', 'boolean'],
            'published_date' => ['sometimes', 'nullable', 'date'],
            'featured_image' => ['sometimes', 'nullable', 'string', 'max:2048'],
        ]);

        $article->update($validated);
        $article->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Article updated successfully.',
            'data' => $article,
        ]);
    }

    /**
     * Delete an article.
     */
    public function destroy(Article $article): JsonResponse
    {
        $article->delete();

        return response()->json([
            'success' => true,
            'message' => 'Article deleted successfully.',
        ]);
    }
}