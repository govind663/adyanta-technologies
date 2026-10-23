<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Services\LeadNotificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rule;
use Throwable;

class LeadController extends Controller
{
    /**
     * List and filter CRM leads.
     *
     * GET /api/v1/admin/leads
     */
    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['sometimes', 'nullable', 'string', 'max:50'],
            'source' => ['sometimes', 'nullable', 'string', 'max:100'],
            'search' => ['sometimes', 'nullable', 'string', 'max:150'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $query = Lead::query();

        if (!empty($validated['status'])) {
            $query->whereRaw(
                'LOWER(TRIM(status)) = ?',
                [mb_strtolower(trim($validated['status']))]
            );
        }

        if (!empty($validated['source'])) {
            $query->where('source', $validated['source']);
        }

        if (!empty($validated['search'])) {
            $search = trim($validated['search']);

            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('company', 'like', "%{$search}%")
                    ->orWhere('mobile', 'like', "%{$search}%");
            });
        }

        $leads = $query
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate($validated['per_page'] ?? 25)
            ->withQueryString();

        return response()->json([
            'success' => true,
            'data' => $leads->items(),
            'meta' => [
                'current_page' => $leads->currentPage(),
                'last_page' => $leads->lastPage(),
                'per_page' => $leads->perPage(),
                'total' => $leads->total(),
                'from' => $leads->firstItem(),
                'to' => $leads->lastItem(),
            ],
            'links' => [
                'first' => $leads->url(1),
                'last' => $leads->url($leads->lastPage()),
                'prev' => $leads->previousPageUrl(),
                'next' => $leads->nextPageUrl(),
            ],
        ]);
    }

    /**
     * Create a lead from a public website form.
     *
     * POST /api/v1/leads
     */
    public function store(
        Request $request,
        LeadNotificationService $notifier
    ): JsonResponse {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'mobile' => ['required', 'string', 'max:50'],
            'company' => ['sometimes', 'nullable', 'string', 'max:255'],
            'service' => ['sometimes', 'nullable', 'string', 'max:255'],
            'industry' => ['sometimes', 'nullable', 'string', 'max:255'],
            'budget' => ['sometimes', 'nullable', 'string', 'max:100'],
            'timeline' => ['sometimes', 'nullable', 'string', 'max:100'],
            'location' => ['sometimes', 'nullable', 'string', 'max:255'],
            'source' => ['sometimes', 'nullable', 'string', 'max:100'],
            'page_url' => ['sometimes', 'nullable', 'url', 'max:2048'],
            'requirement' => ['sometimes', 'nullable', 'string', 'max:10000'],
        ]);

        $validated['name'] = trim($validated['name']);
        $validated['email'] = mb_strtolower(trim($validated['email']));
        $validated['mobile'] = trim($validated['mobile']);
        $validated['source'] = !empty($validated['source'])
            ? trim($validated['source'])
            : 'Web Form';

        // Server-controlled initial values.
        $validated['status'] = 'New';
        $validated['priority'] = !empty($validated['budget'])
            ? 'High'
            : 'Medium';

        $validated['activity_log'] = [[
            'timestamp' => now()->toIso8601String(),
            'action' => 'Lead Created',
            'details' => 'Captured from ' . $validated['source'],
        ]];

        $lead = Lead::create($validated);

        // A notification failure must not undo successful lead creation.
        try {
            $notifier->sendAlert($lead);
        } catch (Throwable $exception) {
            Log::error('Lead notification failed.', [
                'lead_id' => $lead->id,
                'exception' => $exception::class,
                'message' => $exception->getMessage(),
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Your inquiry has been received. Our team will contact you shortly.',
            'data' => [
                'lead_id' => $lead->id,
            ],
        ], 201);
    }

    /**
     * Show one lead.
     * The route must be protected by admin authentication/authorization.
     */
    public function show(Lead $lead): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $lead,
        ]);
    }

    /**
     * Update a lead and record changes in its activity log.
     */
    public function update(Request $request, Lead $lead): JsonResponse
    {
        $validated = $request->validate([
            'status' => [
                'sometimes',
                'required',
                'string',
                Rule::in([
                    'New', 'Contacted', 'Qualified', 'Proposal',
                    'Negotiation', 'Won', 'Lost', 'Spam', 'Closed',
                ]),
            ],
            'priority' => [
                'sometimes',
                'required',
                'string',
                Rule::in(['Low', 'Medium', 'High', 'Urgent']),
            ],
            'assigned_to' => ['sometimes', 'nullable', 'string', 'max:255'],
            'notes' => ['sometimes', 'nullable', 'string', 'max:10000'],
        ]);

        $logs = is_array($lead->activity_log)
            ? $lead->activity_log
            : [];

        if (
            array_key_exists('status', $validated) &&
            $validated['status'] !== $lead->status
        ) {
            $logs[] = [
                'timestamp' => now()->toIso8601String(),
                'action' => 'Status Changed',
                'details' => sprintf(
                    'Status changed from %s to %s.',
                    $lead->status ?? 'Unknown',
                    $validated['status']
                ),
            ];
        }

        if (
            array_key_exists('priority', $validated) &&
            $validated['priority'] !== $lead->priority
        ) {
            $logs[] = [
                'timestamp' => now()->toIso8601String(),
                'action' => 'Priority Changed',
                'details' => sprintf(
                    'Priority changed to %s.',
                    $validated['priority']
                ),
            ];
        }

        if (
            array_key_exists('notes', $validated) &&
            $validated['notes'] !== $lead->notes
        ) {
            $logs[] = [
                'timestamp' => now()->toIso8601String(),
                'action' => 'Notes Updated',
                'details' => 'Lead notes were updated.',
            ];
        }

        if (count($logs) > 100) {
            $logs = array_slice($logs, -100);
        }

        if (
            array_key_exists('status', $validated) ||
            array_key_exists('priority', $validated) ||
            array_key_exists('notes', $validated)
        ) {
            $validated['activity_log'] = $logs;
        }

        $lead->update($validated);
        $lead->refresh();

        return response()->json([
            'success' => true,
            'message' => 'Lead updated successfully.',
            'data' => $lead,
        ]);
    }

    /**
     * Delete a lead.
     */
    public function destroy(Lead $lead): JsonResponse
    {
        $lead->delete();

        return response()->json([
            'success' => true,
            'message' => 'Lead deleted successfully.',
        ]);
    }
}
