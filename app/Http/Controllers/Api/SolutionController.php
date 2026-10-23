<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Solution;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SolutionController extends Controller
{
    /**
     * Public API: List published solutions.
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Solution::query()
            ->where('published', true);

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('overview', 'like', "%{$search}%");
            });
        }

        if (!empty($validated['category'])) {
            $query->where('category', $validated['category']);
        }

        $solutions = $query
            ->orderBy('order')
            ->orderBy('title')
            ->paginate($validated['per_page'] ?? 12)
            ->withQueryString();

        return response()->json([
            'success' => true,
            'data' => $solutions,
        ]);
    }

    /**
     * Public API: Get one published solution by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $solution = Solution::query()
            ->where('slug', $slug)
            ->where('published', true)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $solution,
        ]);
    }

    /**
     * Admin API: Create a solution.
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
                'unique:solutions,slug',
            ],
            'category' => ['required', 'string', 'max:100'],
            'overview' => ['sometimes', 'nullable', 'string', 'max:20000'],

            'business_impact' => ['sometimes', 'nullable', 'array'],
            'business_impact.*' => ['string', 'max:2000'],

            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        $solution = Solution::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Solution created successfully.',
            'data' => $solution,
        ], 201);
    }

    /**
     * Admin API: Update a solution.
     */
    public function update(Request $request, Solution $solution): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('solutions', 'slug')->ignore($solution->id),
            ],
            'category' => ['sometimes', 'required', 'string', 'max:100'],
            'overview' => ['sometimes', 'nullable', 'string', 'max:20000'],

            'business_impact' => ['sometimes', 'nullable', 'array'],
            'business_impact.*' => ['string', 'max:2000'],

            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        $solution->update($validated);
        $solution->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Solution updated successfully.',
            'data' => $solution,
        ]);
    }

    /**
     * Admin API: Delete a solution.
     */
    public function destroy(Solution $solution): JsonResponse
    {
        $solution->delete();

        return response()->json([
            'success' => true,
            'message' => 'Solution deleted successfully.',
        ]);
    }
}
