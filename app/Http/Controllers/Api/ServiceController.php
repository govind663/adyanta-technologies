<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ServiceController extends Controller
{
    public function index(): JsonResponse
    {
        $services = Service::where("published", true)
            ->orderBy("order")
            ->orderBy("title")
            ->get();
        return response()->json($services);
    }

    public function show(string $slug): JsonResponse
    {
        $service = Service::where("slug", $slug)->where("published", true)->firstOrFail();
        return response()->json($service);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "title" => "required|string|max:255",
            "slug" => "required|string|unique:services,slug",
            "category" => "required|string|max:100",
            "short_desc" => "nullable|string",
            "overview" => "nullable|string",
            "technologies" => "nullable|array",
            "features" => "nullable|array",
            "benefits" => "nullable|array",
        ]);

        $service = Service::create($validated);
        return response()->json($service, 201);
    }

    public function update(Request $request, Service $service): JsonResponse
    {
        $validated = $request->validate([
            "title" => "sometimes|required|string|max:255",
            "category" => "sometimes|required|string|max:100",
            "short_desc" => "nullable|string",
            "overview" => "nullable|string",
            "technologies" => "nullable|array",
            "published" => "nullable|boolean",
        ]);

        $service->update($validated);
        return response()->json($service);
    }

    public function destroy(Service $service): JsonResponse
    {
        $service->delete();
        return response()->json(["success" => true, "message" => "Service deleted."]);
    }
}
