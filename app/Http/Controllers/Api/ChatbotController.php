<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Services\AiChatbotService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Throwable;

class ChatbotController extends Controller
{
    /**
     * Handle a chatbot message.
     */
    public function message(
        Request $request,
        AiChatbotService $aiService
    ): JsonResponse {
        $validated = $request->validate([
            'message' => ['required', 'string', 'min:1', 'max:1000'],
            'history' => ['sometimes', 'nullable', 'array', 'max:20'],
            'history.*' => ['required', 'array'],
            'history.*.role' => ['required', 'string', 'in:user,assistant'],
            'history.*.content' => ['required', 'string', 'max:2000'],
        ]);

        try {
            $reply = $aiService->generateResponse(
                trim($validated['message']),
                $validated['history'] ?? []
            );

            if (
                !is_array($reply) ||
                !isset($reply['text']) ||
                !is_string($reply['text'])
            ) {
                Log::error('Chatbot service returned an invalid response.');

                return response()->json([
                    'success' => false,
                    'message' => 'The assistant is temporarily unavailable. Please try again.',
                ], 502);
            }

            return response()->json([
                'success' => true,
                'reply' => $reply['text'],
                'suggested_questions' => is_array(
                    $reply['suggested_questions'] ?? null
                ) ? $reply['suggested_questions'] : [],
                'requires_human' => (bool) (
                    $reply['requires_human'] ?? false
                ),
            ]);
        } catch (Throwable $e) {
            Log::error('Chatbot message generation failed.', [
                'exception' => get_class($e),
                'message' => $e->getMessage(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'The assistant is temporarily unavailable. Please try again shortly.',
            ], 502);
        }
    }

    /**
     * Capture a lead submitted through the chatbot.
     */
    public function captureLead(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'mobile' => ['required', 'string', 'max:50'],
            'requirement' => ['required', 'string', 'max:5000'],
            'company' => ['sometimes', 'nullable', 'string', 'max:255'],
            'industry' => ['sometimes', 'nullable', 'string', 'max:100'],
        ]);

        $validated['name'] = trim($validated['name']);
        $validated['email'] = strtolower(trim($validated['email']));
        $validated['mobile'] = trim($validated['mobile']);
        $validated['requirement'] = trim($validated['requirement']);

        if (
            $validated['name'] === '' ||
            $validated['mobile'] === '' ||
            $validated['requirement'] === ''
        ) {
            throw ValidationException::withMessages([
                'lead' => ['Name, mobile and requirement cannot be empty.'],
            ]);
        }

        $validated['company'] = isset($validated['company'])
            ? trim($validated['company'])
            : null;

        $validated['industry'] = isset($validated['industry'])
            ? trim($validated['industry'])
            : null;

        $validated['source'] = 'AI Chatbot';
        $validated['status'] = 'New';
        $validated['priority'] = 'High';

        try {
            $lead = Lead::create($validated);

            return response()->json([
                'success' => true,
                'message' => 'Thank you! Your enquiry has been submitted successfully.',
                'lead_id' => $lead->id,
            ], 201);
        } catch (Throwable $e) {
            Log::error('Chatbot lead capture failed.', [
                'exception' => get_class($e),
                'message' => $e->getMessage(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'We could not submit your enquiry right now. Please try again.',
            ], 500);
        }
    }
}