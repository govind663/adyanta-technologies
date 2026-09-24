<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class FaqController extends Controller
{
    public function index(): JsonResponse
    {
        $faqs = Faq::where("published", true)->orderBy("order")->get();
        return response()->json($faqs);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "question" => "required|string",
            "answer" => "required|string",
            "category" => "required|string|max:100",
        ]);

        $faq = Faq::create($validated);
        return response()->json($faq, 201);
    }

    public function destroy(Faq $faq): JsonResponse
    {
        $faq->delete();
        return response()->json(["success" => true, "message" => "FAQ item removed."]);
    }
}
