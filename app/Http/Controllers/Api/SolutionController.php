<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Solution;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class SolutionController extends Controller
{
    public function index(): JsonResponse
    {
        $solutions = Solution::where("published", true)->orderBy("order")->get();
        return response()->json($solutions);
    }

    public function show(string $slug): JsonResponse
    {
        $solution = Solution::where("slug", $slug)->where("published", true)->firstOrFail();
        return response()->json($solution);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "title" => "required|string|max:255",
            "slug" => "required|string|unique:solutions,slug",
            "category" => "required|string|max:100",
            "overview" => "nullable|string",
            "business_impact" => "nullable|array",
        ]);

        $solution = Solution::create($validated);
        return response()->json($solution, 201);
    }

    public function update(Request $request, Solution $solution): JsonResponse
    {
        $solution->update($request->all());
        return response()->json($solution);
    }

    public function destroy(Solution $solution): JsonResponse
    {
        $solution->delete();
        return response()->json(["success" => true, "message" => "Solution deleted."]);
    }
}
