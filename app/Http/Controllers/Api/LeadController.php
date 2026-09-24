<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Services\LeadNotificationService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class LeadController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Lead::query();

        if ($request->filled("status")) {
            $query->where("status", $request->input("status"));
        }
        if ($request->filled("source")) {
            $query->where("source", $request->input("source"));
        }
        if ($request->filled("search")) {
            $s = $request->input("search");
            $query->where(function($q) use ($s) {
                $q->where("name", "like", "%{$s}%")
                  ->orWhere("email", "like", "%{$s}%")
                  ->orWhere("company", "like", "%{$s}%")
                  ->orWhere("mobile", "like", "%{$s}%");
            });
        }

        $leads = $query->orderByDesc("created_at")->paginate($request->input("per_page", 25));
        return response()->json($leads);
    }

    public function store(Request $request, LeadNotificationService $notifier): JsonResponse
    {
        $validated = $request->validate([
            "name" => "required|string|max:255",
            "email" => "required|email|max:255",
            "mobile" => "required|string|max:50",
            "company" => "nullable|string|max:255",
            "service" => "nullable|string|max:255",
            "industry" => "nullable|string|max:255",
            "budget" => "nullable|string|max:100",
            "timeline" => "nullable|string|max:100",
            "location" => "nullable|string|max:255",
            "source" => "nullable|string|max:100",
            "page_url" => "nullable|string|max:500",
            "requirement" => "nullable|string",
        ]);

        $validated["status"] = "New";
        $validated["priority"] = $validated["budget"] ? "High" : "Medium";
        $validated["activity_log"] = [
            [
                "timestamp" => now()->toIso8601String(),
                "action" => "Lead Ingested",
                "details" => "Captured from " . ($validated["source"] ?? "Web Form"),
            ]
        ];

        $lead = Lead::create($validated);

        // Send internal notification alert
        $notifier->sendAlert($lead);

        return response()->json([
            "success" => true,
            "message" => "Your technical inquiry has been received. Our senior consultants will connect shortly.",
            "lead_id" => $lead->id,
        ], 201);
    }

    public function show(Lead $lead): JsonResponse
    {
        return response()->json($lead);
    }

    public function update(Request $request, Lead $lead): JsonResponse
    {
        $validated = $request->validate([
            "status" => "nullable|string|in:New,Contacted,Qualified,Proposal,Negotiation,Won,Lost,Spam,Closed",
            "priority" => "nullable|string|in:Low,Medium,High,Urgent",
            "assigned_to" => "nullable|string|max:255",
            "notes" => "nullable|string",
        ]);

        $logs = $lead->activity_log ?? [];
        if (isset($validated["status"]) && $validated["status"] !== $lead->status) {
            $logs[] = [
                "timestamp" => now()->toIso8601String(),
                "action" => "Status Changed",
                "details" => "Status moved to " . $validated["status"],
            ];
            $validated["activity_log"] = $logs;
        }

        $lead->update($validated);

        return response()->json([
            "success" => true,
            "message" => "Lead updated successfully.",
            "lead" => $lead,
        ]);
    }

    public function destroy(Lead $lead): JsonResponse
    {
        $lead->delete();
        return response()->json(["success" => true, "message" => "Lead removed."]);
    }
}
