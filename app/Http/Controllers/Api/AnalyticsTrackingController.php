<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AnalyticsEvent;
use App\Models\AnalyticsPageView;
use App\Models\AnalyticsSession;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AnalyticsTrackingController extends Controller
{
    /**
     * Create or update a visitor session.
     */
    public function session(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'visitor_id' => ['required', 'string', 'max:100'],
            'session_id' => ['required', 'string', 'max:100'],
            'landing_page' => ['nullable', 'string', 'max:2048'],
            'referrer_url' => ['nullable', 'string', 'max:5000'],
            'utm_source' => ['nullable', 'string', 'max:255'],
            'utm_medium' => ['nullable', 'string', 'max:255'],
            'utm_campaign' => ['nullable', 'string', 'max:255'],
            'device_type' => ['nullable', 'string', 'max:50'],
            'browser' => ['nullable', 'string', 'max:100'],
            'operating_system' => ['nullable', 'string', 'max:100'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid analytics session data.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        $session = AnalyticsSession::firstOrNew([
            'session_id' => $data['session_id'],
        ]);

        if (!$session->exists) {
            $session->visitor_id = $data['visitor_id'];
            $session->started_at = now();
            $session->page_views = 0;
            $session->duration_seconds = 0;
        }

        // Do not allow a session ID to be reassigned to another visitor.
        if ($session->visitor_id !== $data['visitor_id']) {
            return response()->json([
                'message' => 'Session and visitor IDs do not match.',
            ], 409);
        }

        $session->last_activity_at = now();

        foreach ([
            'landing_page',
            'referrer_url',
            'utm_source',
            'utm_medium',
            'utm_campaign',
            'device_type',
            'browser',
            'operating_system',
        ] as $field) {
            if (array_key_exists($field, $data) && $data[$field] !== null) {
                if ($field === 'landing_page' && $session->exists
                    && $session->getOriginal('landing_page') !== null) {
                    continue;
                }

                $session->{$field} = $data[$field];
            }
        }

        // Only use the authenticated user when available.
        if ($request->user()) {
            $session->user_id = $request->user()->id;
        }

        $session->save();

        return response()->json([
            'message' => 'Analytics session recorded.',
            'session_id' => $session->session_id,
        ]);
    }

    /**
     * Record a page view.
     */
    public function pageView(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'session_id' => ['required', 'string', 'max:100'],
            'page_url' => ['required', 'string', 'max:5000'],
            'page_path' => ['nullable', 'string', 'max:512'],
            'page_title' => ['nullable', 'string', 'max:500'],
            'referrer_url' => ['nullable', 'string', 'max:5000'],
            'utm_source' => ['nullable', 'string', 'max:255'],
            'utm_medium' => ['nullable', 'string', 'max:255'],
            'utm_campaign' => ['nullable', 'string', 'max:255'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid page view data.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        $session = AnalyticsSession::where(
            'session_id',
            $data['session_id']
        )->first();

        if (!$session) {
            return response()->json([
                'message' => 'Analytics session not found.',
            ], 404);
        }

        $pageView = $session->pageViews()->create([
            'page_url' => $data['page_url'],
            'page_path' => $data['page_path']
                ?? parse_url($data['page_url'], PHP_URL_PATH),
            'page_title' => $data['page_title'] ?? null,
            'referrer_url' => $data['referrer_url'] ?? null,
            'utm_source' => $data['utm_source'] ?? null,
            'utm_medium' => $data['utm_medium'] ?? null,
            'utm_campaign' => $data['utm_campaign'] ?? null,
            'viewed_at' => now(),
        ]);

        $session->increment('page_views');
        $session->last_activity_at = now();
        $session->save();

        return response()->json([
            'message' => 'Page view recorded.',
            'page_view_id' => $pageView->id,
        ], 201);
    }

    /**
     * Record an interaction or conversion event.
     */
    public function event(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'session_id' => ['required', 'string', 'max:100'],
            'page_view_id' => ['nullable', 'integer'],
            'event_name' => ['required', 'string', 'max:100'],
            'event_category' => ['nullable', 'string', 'max:100'],
            'element_type' => ['nullable', 'string', 'max:100'],
            'element_id' => ['nullable', 'string', 'max:255'],
            'element_text' => ['nullable', 'string', 'max:255'],
            'element_url' => ['nullable', 'string', 'max:5000'],
            'event_data' => ['nullable', 'array'],
            'is_conversion' => ['sometimes', 'boolean'],
            'conversion_type' => ['nullable', 'string', 'max:100'],
            'conversion_value' => ['nullable', 'numeric', 'min:0'],
            'conversion_currency' => ['nullable', 'string', 'size:3'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid analytics event data.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        $session = AnalyticsSession::where(
            'session_id',
            $data['session_id']
        )->first();

        if (!$session) {
            return response()->json([
                'message' => 'Analytics session not found.',
            ], 404);
        }

        $pageView = null;

        if (!empty($data['page_view_id'])) {
            $pageView = AnalyticsPageView::whereKey(
                $data['page_view_id']
            )->where(
                'analytics_session_id',
                $session->id
            )->first();

            if (!$pageView) {
                return response()->json([
                    'message' => 'Page view does not belong to this session.',
                ], 422);
            }
        }

        $event = $session->events()->create([
            'analytics_page_view_id' => $pageView?->id,
            'event_name' => $data['event_name'],
            'event_category' => $data['event_category'] ?? null,
            'element_type' => $data['element_type'] ?? null,
            'element_id' => $data['element_id'] ?? null,
            'element_text' => $data['element_text'] ?? null,
            'element_url' => $data['element_url'] ?? null,
            'event_data' => $data['event_data'] ?? null,
            'occurred_at' => now(),
            'is_conversion' => $data['is_conversion'] ?? false,
            'conversion_type' => $data['conversion_type'] ?? null,
            'conversion_value' => $data['conversion_value'] ?? null,
            'conversion_currency' => isset($data['conversion_currency'])
                ? Str::upper($data['conversion_currency'])
                : null,
        ]);

        $session->last_activity_at = now();
        $session->save();

        return response()->json([
            'message' => 'Analytics event recorded.',
            'event_id' => $event->id,
        ], 201);
    }

    /**
     * Update page duration and session activity.
     */
    public function heartbeat(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'session_id' => ['required', 'string', 'max:100'],
            'page_view_id' => ['nullable', 'integer'],
            'time_on_page_seconds' => ['nullable', 'integer', 'min:0', 'max:86400'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Invalid heartbeat data.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        $session = AnalyticsSession::where(
            'session_id',
            $data['session_id']
        )->first();

        if (!$session) {
            return response()->json([
                'message' => 'Analytics session not found.',
            ], 404);
        }

        if (!empty($data['page_view_id'])) {
            $pageView = AnalyticsPageView::whereKey(
                $data['page_view_id']
            )->where(
                'analytics_session_id',
                $session->id
            )->first();

            if (!$pageView) {
                return response()->json([
                    'message' => 'Page view does not belong to this session.',
                ], 422);
            }

            $pageView->time_on_page_seconds = max(
                (int) $pageView->time_on_page_seconds,
                (int) ($data['time_on_page_seconds'] ?? 0)
            );

            $pageView->save();
        }

        $session->last_activity_at = now();

        if ($session->started_at) {
            $session->duration_seconds = max(
                (int) $session->duration_seconds,
                (int) $session->started_at->diffInSeconds(now())
            );
        }

        $session->save();

        return response()->json([
            'message' => 'Analytics heartbeat recorded.',
        ]);
    }
}
