<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class TestimonialController extends Controller
{
    public function index(): JsonResponse
    {
        $items = Testimonial::where("published", true)->orderBy("order")->get();
        return response()->json($items);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "client_name" => "required|string|max:255",
            "company" => "required|string|max:255",
            "designation" => "required|string|max:255",
            "review" => "required|string",
            "rating" => "required|integer|min:1|max:5",
            "project_slug" => "nullable|string|max:255",
        ]);

        $validated["published"] = true;
        $test = Testimonial::create($validated);
        return response()->json($test, 201);
    }

    public function destroy(Testimonial $testimonial): JsonResponse
    {
        $testimonial->delete();
        return response()->json(["success" => true, "message" => "Testimonial removed."]);
    }
}
