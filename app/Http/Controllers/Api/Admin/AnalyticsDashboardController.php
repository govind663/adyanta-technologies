<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AnalyticsEvent;
use App\Models\AnalyticsPageView;
use App\Models\AnalyticsSession;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AnalyticsDashboardController extends Controller
{
    /**
     * Return visitor analytics dashboard statistics.
     */
    public function stats(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $from = $validated['from'] ?? now()->subDays(29)->toDateString();
        $to = $validated['to'] ?? now()->toDateString();

        $start = \Illuminate\Support\Carbon::parse($from)->startOfDay();
        $end = \Illuminate\Support\Carbon::parse($to)->endOfDay();

        $sessionsQuery = AnalyticsSession::query()
            ->whereBetween('started_at', [$start, $end]);

        $pageViewsQuery = AnalyticsPageView::query()
            ->whereBetween('viewed_at', [$start, $end]);

        $eventsQuery = AnalyticsEvent::query()
            ->whereBetween('occurred_at', [$start, $end]);

        $totalSessions = (clone $sessionsQuery)->count();

        $uniqueVisitors = (clone $sessionsQuery)
            ->distinct('visitor_id')
            ->count('visitor_id');

        $totalPageViews = (clone $pageViewsQuery)->count();

        $totalEvents = (clone $eventsQuery)->count();

        $totalConversions = (clone $eventsQuery)
            ->where('is_conversion', true)
            ->count();

        $averageDuration = (clone $sessionsQuery)
            ->avg('duration_seconds');

        $deviceBreakdown = (clone $sessionsQuery)
            ->selectRaw('COALESCE(device_type, ?) as device, COUNT(*) as total', ['Unknown'])
            ->groupBy('device_type')
            ->orderByDesc('total')
            ->get();

        $trafficSources = (clone $sessionsQuery)
            ->selectRaw('COALESCE(NULLIF(utm_source, ?), ?) as source, COUNT(*) as total', ['', 'Direct / Unknown'])
            ->groupBy('utm_source')
            ->orderByDesc('total')
            ->limit(10)
            ->get();

        $topPages = (clone $pageViewsQuery)
            ->selectRaw('page_path, MAX(page_title) as page_title, COUNT(*) as total')
            ->groupBy('page_path')
            ->orderByDesc('total')
            ->limit(10)
            ->get();

        $dailyStats = (clone $sessionsQuery)
            ->selectRaw('DATE(started_at) as date, COUNT(*) as sessions, COUNT(DISTINCT visitor_id) as visitors')
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json([
            'success' => true,
            'filters' => [
                'from' => $start->toDateString(),
                'to' => $end->toDateString(),
            ],
            'summary' => [
                'unique_visitors' => $uniqueVisitors,
                'total_sessions' => $totalSessions,
                'total_page_views' => $totalPageViews,
                'total_events' => $totalEvents,
                'total_conversions' => $totalConversions,
                'average_session_duration_seconds' => round((float) $averageDuration, 2),
                'pages_per_session' => $totalSessions > 0
                    ? round($totalPageViews / $totalSessions, 2)
                    : 0,
                'conversion_rate_percent' => $totalSessions > 0
                    ? round(($totalConversions / $totalSessions) * 100, 2)
                    : 0,
            ],
            'devices' => $deviceBreakdown,
            'traffic_sources' => $trafficSources,
            'top_pages' => $topPages,
            'daily_stats' => $dailyStats,
        ]);
    }

    /**
     * Return recent visitor sessions.
     */
    public function sessions(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $sessions = AnalyticsSession::query()
            ->withCount(['pageViews', 'events'])
            ->latest('started_at')
            ->paginate($validated['per_page'] ?? 20);

        return response()->json([
            'success' => true,
            'data' => $sessions,
        ]);
    }

    /**
     * Return recent analytics events.
     */
    public function events(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'per_page' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $events = AnalyticsEvent::query()
            ->with([
                'session:id,visitor_id,session_id',
                'pageView:id,page_path,page_title',
            ])
            ->latest('occurred_at')
            ->paginate($validated['per_page'] ?? 20);

        return response()->json([
            'success' => true,
            'data' => $events,
        ]);
    }

    /**
     * Return popular pages.
     */
    public function pages(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
            'limit' => ['nullable', 'integer', 'min:1', 'max:100'],
        ]);

        $from = $validated['from'] ?? now()->subDays(29)->toDateString();
        $to = $validated['to'] ?? now()->toDateString();

        $start = \Illuminate\Support\Carbon::parse($from)->startOfDay();
        $end = \Illuminate\Support\Carbon::parse($to)->endOfDay();

        $pages = AnalyticsPageView::query()
            ->whereBetween('viewed_at', [$start, $end])
            ->selectRaw('page_path, MAX(page_title) as page_title, COUNT(*) as page_views, COUNT(DISTINCT analytics_session_id) as sessions')
            ->groupBy('page_path')
            ->orderByDesc('page_views')
            ->limit($validated['limit'] ?? 20)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $pages,
        ]);
    }
}
