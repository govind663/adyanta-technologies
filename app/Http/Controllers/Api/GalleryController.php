<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
// use Illuminate\Validation\Rule;

class GalleryController extends Controller
{
    /**
     * Get published gallery items.
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
        ]);

        $query = GalleryItem::query()
            ->where('published', true);

        if (
            !empty($validated['category']) &&
            strtolower($validated['category']) !== 'all'
        ) {
            $query->where('category', $validated['category']);
        }

        if (!empty($validated['search'])) {
            $search = $validated['search'];

            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('caption', 'like', "%{$search}%")
                    ->orWhere('alt_text', 'like', "%{$search}%");
            });
        }

        $items = $query
            ->orderBy('order')
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $items,
        ]);
    }

    /**
     * Create a gallery item.
     * Protect this endpoint with admin authorization.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'image_url' => ['required', 'url', 'max:2048'],
            'alt_text' => ['required', 'string', 'max:255'],
            'caption' => ['sometimes', 'nullable', 'string', 'max:500'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
            'published' => ['sometimes', 'boolean'],
        ]);

        $item = GalleryItem::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Gallery item created successfully.',
            'data' => $item,
        ], 201);
    }

    /**
     * Update an existing gallery item.
     */
    public function update(
        Request $request,
        GalleryItem $galleryItem
    ): JsonResponse {
        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'category' => ['sometimes', 'required', 'string', 'max:100'],
            'image_url' => ['sometimes', 'required', 'url', 'max:2048'],
            'alt_text' => ['sometimes', 'required', 'string', 'max:255'],
            'caption' => ['sometimes', 'nullable', 'string', 'max:500'],
            'order' => ['sometimes', 'integer', 'min:0', 'max:100000'],
            'published' => ['sometimes', 'boolean'],
        ]);

        $galleryItem->update($validated);
        $galleryItem->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Gallery item updated successfully.',
            'data' => $galleryItem,
        ]);
    }

    /**
     * Delete a gallery item.
     */
    public function destroy(GalleryItem $galleryItem): JsonResponse
    {
        $galleryItem->delete();

        return response()->json([
            'success' => true,
            'message' => 'Gallery item deleted successfully.',
        ]);
    }
}