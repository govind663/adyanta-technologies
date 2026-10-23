<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
// use Illuminate\Validation\Rule;

class TestimonialController extends Controller
{
    /**
     * Public API: Get published testimonials.
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
            'rating' => ['sometimes', 'integer', 'min:1', 'max:5'],
            'project_slug' => ['sometimes', 'nullable', 'string', 'max:255'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Testimonial::query()
            ->where('published', true);

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('client_name', 'like', "%{$search}%")
                    ->orWhere('company', 'like', "%{$search}%")
                    ->orWhere('designation', 'like', "%{$search}%")
                    ->orWhere('review', 'like', "%{$search}%");
            });
        }

        if (isset($validated['rating'])) {
            $query->where('rating', $validated['rating']);
        }

        if (!empty($validated['project_slug'])) {
            $query->where('project_slug', $validated['project_slug']);
        }

        $items = $query
            ->orderBy('order')
            ->orderByDesc('created_at')
            ->paginate($validated['per_page'] ?? 12)
            ->withQueryString();

        return response()->json([
            'success' => true,
            'data' => $items,
        ]);
    }

    /**
     * Admin API: Create a testimonial.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'client_name' => ['required', 'string', 'max:255'],
            'company' => ['required', 'string', 'max:255'],
            'designation' => ['required', 'string', 'max:255'],
            'review' => ['required', 'string', 'max:10000'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'project_slug' => [
                'sometimes',
                'nullable',
                'string',
                'max:255',
            ],
            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        // Default to unpublished so testimonials can be reviewed first.
        $validated['published'] = $validated['published'] ?? false;

        $testimonial = Testimonial::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Testimonial created successfully.',
            'data' => $testimonial,
        ], 201);
    }

    /**
     * Admin API: Update a testimonial.
     */
    public function update(
        Request $request,
        Testimonial $testimonial
    ): JsonResponse {
        $validated = $request->validate([
            'client_name' => ['sometimes', 'required', 'string', 'max:255'],
            'company' => ['sometimes', 'required', 'string', 'max:255'],
            'designation' => ['sometimes', 'required', 'string', 'max:255'],
            'review' => ['sometimes', 'required', 'string', 'max:10000'],
            'rating' => ['sometimes', 'required', 'integer', 'min:1', 'max:5'],
            'project_slug' => [
                'sometimes',
                'nullable',
                'string',
                'max:255',
            ],
            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        $testimonial->update($validated);
        $testimonial->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Testimonial updated successfully.',
            'data' => $testimonial,
        ]);
    }

    /**
     * Admin API: Delete a testimonial.
     */
    public function destroy(Testimonial $testimonial): JsonResponse
    {
        $testimonial->delete();

        return response()->json([
            'success' => true,
            'message' => 'Testimonial deleted successfully.',
        ]);
    }
}
