<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Industry;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class IndustryController extends Controller
{
    public function index(): JsonResponse
    {
        $industries = Industry::where("published", true)->orderBy("order")->get();
        return response()->json($industries);
    }

    public function show(string $slug): JsonResponse
    {
        $industry = Industry::where("slug", $slug)->where("published", true)->firstOrFail();
        return response()->json($industry);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "name" => "required|string|max:255",
            "slug" => "required|string|unique:industries,slug",
            "category" => "required|string|max:100",
            "overview" => "nullable|string",
            "verified_case_studies" => "nullable|array",
        ]);

        $industry = Industry::create($validated);
        return response()->json($industry, 201);
    }

    public function update(Request $request, Industry $industry): JsonResponse
    {
        $industry->update($request->all());
        return response()->json($industry);
    }

    public function destroy(Industry $industry): JsonResponse
    {
        $industry->delete();
        return response()->json(["success" => true, "message" => "Industry removed."]);
    }
}
