<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Portfolio;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class PortfolioController extends Controller
{
    public function index(): JsonResponse
    {
        $projects = Portfolio::where("published", true)
            ->orderBy("order")
            ->orderByDesc("featured")
            ->get();
        return response()->json($projects);
    }

    public function show(string $slug): JsonResponse
    {
        $project = Portfolio::where("slug", $slug)->where("published", true)->firstOrFail();
        return response()->json($project);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "name" => "required|string|max:255",
            "slug" => "required|string|unique:portfolios,slug",
            "client" => "required|string|max:255",
            "category" => "required|string|max:100",
            "short_summary" => "required|string",
            "live_url" => "nullable|url",
            "verified" => "boolean",
        ]);

        $project = Portfolio::create($validated);
        return response()->json($project, 201);
    }

    public function update(Request $request, Portfolio $portfolio): JsonResponse
    {
        $portfolio->update($request->all());
        return response()->json($portfolio);
    }

    public function destroy(Portfolio $portfolio): JsonResponse
    {
        $portfolio->delete();
        return response()->json(["success" => true, "message" => "Case study removed."]);
    }
}
