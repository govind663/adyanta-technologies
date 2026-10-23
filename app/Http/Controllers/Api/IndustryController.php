<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Industry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class IndustryController extends Controller
{
    /**
     * List published industries with optional search and pagination.
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Industry::query()
            ->where('published', true);

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('overview', 'like', "%{$search}%");
            });
        }

        if (!empty($validated['category'])) {
            $query->where('category', $validated['category']);
        }

        $industries = $query
            ->orderBy('order')
            ->orderBy('name')
            ->paginate($validated['per_page'] ?? 12)
            ->withQueryString();

        return response()->json([
            'success' => true,
            'data' => $industries,
        ]);
    }

    /**
     * Show a single published industry by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $industry = Industry::query()
            ->where('slug', $slug)
            ->where('published', true)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $industry,
        ]);
    }

    /**
     * Create an industry.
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
                'unique:industries,slug',
            ],
            'category' => ['required', 'string', 'max:100'],
            'overview' => ['nullable', 'string', 'max:10000'],
            'verified_case_studies' => ['sometimes', 'nullable', 'array', 'max:50'],
            'verified_case_studies.*' => ['array'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
            'published' => ['sometimes', 'boolean'],
        ]);

        $industry = Industry::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Industry created successfully.',
            'data' => $industry,
        ], 201);
    }

    /**
     * Update an existing industry.
     */
    public function update(Request $request, Industry $industry): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('industries', 'slug')->ignore($industry->id),
            ],
            'category' => ['sometimes', 'required', 'string', 'max:100'],
            'overview' => ['sometimes', 'nullable', 'string', 'max:10000'],
            'verified_case_studies' => ['sometimes', 'nullable', 'array', 'max:50'],
            'verified_case_studies.*' => ['array'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
            'published' => ['sometimes', 'boolean'],
        ]);

        $industry->update($validated);
        $industry->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Industry updated successfully.',
            'data' => $industry,
        ]);
    }

    /**
     * Delete an industry.
     */
    public function destroy(Industry $industry): JsonResponse
    {
        $industry->delete();

        return response()->json([
            'success' => true,
            'message' => 'Industry deleted successfully.',
        ]);
    }
}