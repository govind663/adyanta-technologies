<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class GalleryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = GalleryItem::where("published", true);

        if ($request->filled("category") && $request->input("category") !== "all") {
            $query->where("category", $request->input("category"));
        }

        $items = $query->orderBy("order")->orderByDesc("created_at")->get();
        return response()->json($items);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "title" => "required|string|max:255",
            "category" => "required|string|max:100",
            "image_url" => "required|string|max:1000",
            "alt_text" => "required|string|max:255",
            "caption" => "nullable|string|max:500",
        ]);

        $item = GalleryItem::create($validated);
        return response()->json($item, 201);
    }

    public function destroy(GalleryItem $galleryItem): JsonResponse
    {
        $galleryItem->delete();
        return response()->json(["success" => true, "message" => "Asset deleted."]);
    }
}
