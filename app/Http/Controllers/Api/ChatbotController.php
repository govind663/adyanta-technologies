<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\AiChatbotService;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ChatbotController extends Controller
{
    public function message(Request $request, AiChatbotService $aiService): JsonResponse
    {
        $validated = $request->validate([
            "message" => "required|string|max:1000",
            "history" => "nullable|array",
        ]);

        $reply = $aiService->generateResponse($validated["message"], $validated["history"] ?? []);

        return response()->json([
            "reply" => $reply["text"],
            "suggested_questions" => $reply["suggested_questions"],
            "requires_human" => $reply["requires_human"],
        ]);
    }

    public function captureLead(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "name" => "required|string|max:255",
            "email" => "required|email|max:255",
            "mobile" => "required|string|max:50",
            "requirement" => "required|string",
            "company" => "nullable|string",
            "industry" => "nullable|string",
        ]);

        $validated["source"] = "AI Chatbot";
        $validated["status"] = "New";
        $validated["priority"] = "High";

        $lead = Lead::create($validated);

        return response()->json([
            "success" => true,
            "message" => "Lead captured via AI Assistant.",
            "lead_id" => $lead->id,
        ], 201);
    }
}
