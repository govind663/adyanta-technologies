<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Location;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class LocationController extends Controller
{
    public function index(): JsonResponse
    {
        $locations = Location::where("published", true)->get();
        return response()->json($locations);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "city" => "required|string|max:100",
            "state" => "required|string|max:100",
            "country" => "required|string|max:100",
            "address" => "required|string",
            "phone" => "required|string",
            "email" => "required|email",
            "description" => "nullable|string",
        ]);

        $loc = Location::create($validated);
        return response()->json($loc, 201);
    }
}
