<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PortfolioController extends Controller
{
    /**
     * List published portfolio projects.
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'featured' => ['sometimes', 'boolean'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Portfolio::query()
            ->where('published', true);

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('client', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('short_summary', 'like', "%{$search}%");
            });
        }

        if (!empty($validated['category'])) {
            $query->where('category', $validated['category']);
        }

        if (array_key_exists('featured', $validated)) {
            $query->where('featured', $validated['featured']);
        }

        $projects = $query
            ->orderBy('order')
            ->orderByDesc('featured')
            ->orderByDesc('created_at')
            ->paginate($validated['per_page'] ?? 12)
            ->withQueryString();

        return response()->json([
            'success' => true,
            'data' => $projects,
        ]);
    }

    /**
     * Show a published project by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $project = Portfolio::query()
            ->where('slug', $slug)
            ->where('published', true)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $project,
        ]);
    }

    /**
     * Create a portfolio project.
     * This endpoint should be admin-only.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => [
                'required',
                'string',
                'max:255',
                'alpha_dash',
                'unique:portfolios,slug',
            ],
            'client' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'short_summary' => ['required', 'string', 'max:5000'],
            'live_url' => ['sometimes', 'nullable', 'url', 'max:2048'],
            'verified' => ['sometimes', 'boolean'],
            'featured' => ['sometimes', 'boolean'],
            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        $project = Portfolio::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Portfolio project created successfully.',
            'data' => $project,
        ], 201);
    }

    /**
     * Update a portfolio project.
     */
    public function update(
        Request $request,
        Portfolio $portfolio
    ): JsonResponse {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('portfolios', 'slug')->ignore($portfolio->id),
            ],
            'client' => ['sometimes', 'required', 'string', 'max:255'],
            'category' => ['sometimes', 'required', 'string', 'max:100'],
            'short_summary' => ['sometimes', 'required', 'string', 'max:5000'],
            'live_url' => ['sometimes', 'nullable', 'url', 'max:2048'],
            'verified' => ['sometimes', 'boolean'],
            'featured' => ['sometimes', 'boolean'],
            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        $portfolio->update($validated);
        $portfolio->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Portfolio project updated successfully.',
            'data' => $portfolio,
        ]);
    }

    /**
     * Delete a portfolio project.
     */
    public function destroy(Portfolio $portfolio): JsonResponse
    {
        $portfolio->delete();

        return response()->json([
            'success' => true,
            'message' => 'Portfolio project deleted successfully.',
        ]);
    }
}