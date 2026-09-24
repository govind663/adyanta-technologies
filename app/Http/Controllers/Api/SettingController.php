<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class SettingController extends Controller
{
    public function index(): JsonResponse
    {
        $settings = Setting::all()->pluck("value", "key");
        return response()->json($settings);
    }

    public function update(Request $request): JsonResponse
    {
        $data = $request->all();
        foreach ($data as $key => $val) {
            Setting::updateOrCreate(["key" => $key], ["value" => $val]);
        }
        return response()->json(["success" => true, "message" => "Settings saved."]);
    }
}
