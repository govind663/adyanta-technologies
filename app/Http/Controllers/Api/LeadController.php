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
            'source' => ['sometimes', 'nullable', 'string', 'max:255'],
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
            $query->where('source', trim($validated['source']));
        }

        if (!empty($validated['search'])) {
            $query->search($validated['search']);
        }

        $leads = $query
            ->latestFirst()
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
     * POST /api/v1/contact
     * POST /api/v1/leads
     * POST /api/v1/quote
     */
    public function store(
        Request $request,
        LeadNotificationService $notifier
    ): JsonResponse {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'mobile' => ['required', 'string', 'max:255'],

            'company' => ['sometimes', 'nullable', 'string', 'max:255'],
            'service' => ['sometimes', 'nullable', 'string', 'max:255'],
            'industry' => ['sometimes', 'nullable', 'string', 'max:255'],
            'budget' => ['sometimes', 'nullable', 'string', 'max:255'],
            'timeline' => ['sometimes', 'nullable', 'string', 'max:255'],
            'location' => ['sometimes', 'nullable', 'string', 'max:255'],

            'source' => ['sometimes', 'nullable', 'string', 'max:255'],
            'page_url' => ['sometimes', 'nullable', 'url', 'max:2048'],

            'utm_campaign' => ['sometimes', 'nullable', 'string', 'max:255'],
            'utm_source' => ['sometimes', 'nullable', 'string', 'max:255'],
            'utm_medium' => ['sometimes', 'nullable', 'string', 'max:255'],

            'requirement' => ['sometimes', 'nullable', 'string', 'max:10000'],
        ]);

        // Normalize contact details.
        $validated['name'] = trim($validated['name']);
        $validated['email'] = mb_strtolower(trim($validated['email']));
        $validated['mobile'] = trim($validated['mobile']);

        // Normalize optional string fields.
        foreach ([
            'company',
            'service',
            'industry',
            'budget',
            'timeline',
            'location',
            'source',
            'page_url',
            'utm_campaign',
            'utm_source',
            'utm_medium',
            'requirement',
        ] as $field) {
            if (isset($validated[$field])) {
                $validated[$field] = trim($validated[$field]);

                if ($validated[$field] === '') {
                    $validated[$field] = null;
                }
            }
        }

        // Default source.
        $validated['source'] = $validated['source'] ?: 'Web Form';

        // Server-controlled initial CRM values.
        $validated['status'] = 'New';

        $validated['priority'] = !empty($validated['budget'])
            ? 'High'
            : 'Medium';

        // Initial activity history.
        $validated['activity_log'] = [[
            'timestamp' => now()->toIso8601String(),
            'action' => 'Lead Created',
            'details' => 'Lead captured from ' . $validated['source'],
        ]];

        // Save lead to database.
        $lead = Lead::create($validated);

        // Send notification without affecting successful lead creation.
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
     *
     * Admin authentication/authorization required.
     */
    public function show(Lead $lead): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $lead,
        ]);
    }

    /**
     * Update an existing CRM lead.
     *
     * Admin authentication/authorization required.
     */
    public function update(Request $request, Lead $lead): JsonResponse
    {
        $validated = $request->validate([
            // Contact information
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => ['sometimes', 'required', 'email', 'max:255'],
            'mobile' => ['sometimes', 'required', 'string', 'max:255'],

            // Business/project information
            'company' => ['sometimes', 'nullable', 'string', 'max:255'],
            'service' => ['sometimes', 'nullable', 'string', 'max:255'],
            'industry' => ['sometimes', 'nullable', 'string', 'max:255'],
            'budget' => ['sometimes', 'nullable', 'string', 'max:255'],
            'timeline' => ['sometimes', 'nullable', 'string', 'max:255'],
            'location' => ['sometimes', 'nullable', 'string', 'max:255'],
            'requirement' => ['sometimes', 'nullable', 'string', 'max:10000'],

            // CRM management
            'status' => [
                'sometimes',
                'required',
                'string',
                Rule::in([
                    'New',
                    'Contacted',
                    'Qualified',
                    'Proposal',
                    'Negotiation',
                    'Won',
                    'Lost',
                    'Spam',
                    'Closed',
                ]),
            ],

            'priority' => [
                'sometimes',
                'required',
                'string',
                Rule::in([
                    'Low',
                    'Medium',
                    'High',
                    'Urgent',
                ]),
            ],

            'assigned_to' => ['sometimes', 'nullable', 'string', 'max:255'],
            'notes' => ['sometimes', 'nullable', 'string', 'max:10000'],
        ]);

        // Normalize email and text values.
        if (isset($validated['email'])) {
            $validated['email'] = mb_strtolower(trim($validated['email']));
        }

        if (isset($validated['name'])) {
            $validated['name'] = trim($validated['name']);
        }

        if (isset($validated['mobile'])) {
            $validated['mobile'] = trim($validated['mobile']);
        }

        foreach ([
            'company',
            'service',
            'industry',
            'budget',
            'timeline',
            'location',
            'requirement',
            'assigned_to',
            'notes',
        ] as $field) {
            if (isset($validated[$field])) {
                $validated[$field] = trim($validated[$field]);

                if ($validated[$field] === '') {
                    $validated[$field] = null;
                }
            }
        }

        // Existing activity history.
        $logs = is_array($lead->activity_log)
            ? $lead->activity_log
            : [];

        // Track changes to CRM fields.
        $trackedFields = [
            'status' => 'Status Changed',
            'priority' => 'Priority Changed',
            'assigned_to' => 'Lead Assignment Changed',
            'notes' => 'Notes Updated',
        ];

        foreach ($trackedFields as $field => $action) {
            if (
                array_key_exists($field, $validated) &&
                $validated[$field] !== $lead->{$field}
            ) {
                $oldValue = $lead->{$field};

                $logs[] = [
                    'timestamp' => now()->toIso8601String(),
                    'action' => $action,
                    'details' => match ($field) {
                        'status' => sprintf(
                            'Status changed from %s to %s.',
                            $oldValue ?? 'Unknown',
                            $validated[$field] ?? 'Empty'
                        ),

                        'priority' => sprintf(
                            'Priority changed from %s to %s.',
                            $oldValue ?? 'Unknown',
                            $validated[$field] ?? 'Empty'
                        ),

                        'assigned_to' => 'Lead assignment was updated.',

                        'notes' => 'Lead notes were updated.',

                        default => 'Lead information was updated.',
                    },
                ];
            }
        }

        // Keep the latest 100 activity entries.
        if (count($logs) > 100) {
            $logs = array_slice($logs, -100);
        }

        // Save activity history only when CRM fields change.
        foreach (array_keys($trackedFields) as $field) {
            if (
                array_key_exists($field, $validated) &&
                $validated[$field] !== $lead->{$field}
            ) {
                $validated['activity_log'] = $logs;
                break;
            }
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
     *
     * Admin authentication/authorization required.
     */
    public function destroy(Lead $lead): JsonResponse
    {
        $leadId = $lead->id;

        $lead->delete();

        Log::info('CRM lead deleted.', [
            'lead_id' => $leadId,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Lead deleted successfully.',
        ]);
    }
}
