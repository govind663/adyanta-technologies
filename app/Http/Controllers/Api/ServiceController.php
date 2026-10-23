<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ServiceController extends Controller
{
    /**
     * Public API: Get published services.
     *
     * Optional query parameters:
     * ?search=web
     * ?category=Development
     * ?per_page=12
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Service::query()
            ->where('published', true);

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('short_desc', 'like', "%{$search}%")
                    ->orWhere('overview', 'like', "%{$search}%");
            });
        }

        if (!empty($validated['category'])) {
            $query->where('category', $validated['category']);
        }

        $services = $query
            ->orderBy('order')
            ->orderBy('title')
            ->paginate($validated['per_page'] ?? 12)
            ->withQueryString();

        return response()->json([
            'success' => true,
            'data' => $services,
        ]);
    }

    /**
     * Public API: Get a single published service by slug.
     */
    public function show(string $slug): JsonResponse
    {
        $service = Service::query()
            ->where('slug', $slug)
            ->where('published', true)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'data' => $service,
        ]);
    }

    /**
     * Admin API: Create a service.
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
                'unique:services,slug',
            ],
            'category' => ['required', 'string', 'max:100'],
            'short_desc' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'overview' => ['sometimes', 'nullable', 'string', 'max:20000'],

            'technologies' => ['sometimes', 'nullable', 'array'],
            'technologies.*' => ['string', 'max:100'],

            'features' => ['sometimes', 'nullable', 'array'],
            'features.*' => ['string', 'max:500'],

            'benefits' => ['sometimes', 'nullable', 'array'],
            'benefits.*' => ['string', 'max:500'],

            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        $service = Service::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Service created successfully.',
            'data' => $service,
        ], 201);
    }

    /**
     * Admin API: Update a service.
     */
    public function update(Request $request, Service $service): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],

            'slug' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('services', 'slug')->ignore($service->id),
            ],

            'category' => ['sometimes', 'required', 'string', 'max:100'],
            'short_desc' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'overview' => ['sometimes', 'nullable', 'string', 'max:20000'],

            'technologies' => ['sometimes', 'nullable', 'array'],
            'technologies.*' => ['string', 'max:100'],

            'features' => ['sometimes', 'nullable', 'array'],
            'features.*' => ['string', 'max:500'],

            'benefits' => ['sometimes', 'nullable', 'array'],
            'benefits.*' => ['string', 'max:500'],

            'published' => ['sometimes', 'boolean'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
        ]);

        $service->update($validated);
        $service->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Service updated successfully.',
            'data' => $service,
        ]);
    }

    /**
     * Admin API: Delete a service.
     */
    public function destroy(Service $service): JsonResponse
    {
        $service->delete();

        return response()->json([
            'success' => true,
            'message' => 'Service deleted successfully.',
        ]);
    }
}
