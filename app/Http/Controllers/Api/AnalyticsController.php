<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Throwable;

class AnalyticsController extends Controller
{
    /**
     * Return CRM analytics from the database.
     *
     * GET /api/v1/admin/analytics/stats
     */
    public function stats(Request $request): JsonResponse
    {
        try {
            $now = now();

            $today = $now->copy()->startOfDay();
            $last7Days = $now->copy()->subDays(6)->startOfDay();
            $last30Days = $now->copy()->subDays(29)->startOfDay();

            /*
             * Count leads by normalized status.
             */
            $statusCounts = Lead::query()
                ->selectRaw(
                    "LOWER(TRIM(COALESCE(status, ''))) AS normalized_status"
                )
                ->selectRaw('COUNT(*) AS total')
                ->groupBy('normalized_status')
                ->pluck('total', 'normalized_status');

            $totalLeads = (int) $statusCounts->sum();

            $newLeads = (int) ($statusCounts['new'] ?? 0);
            $qualifiedLeads = (int) ($statusCounts['qualified'] ?? 0);
            $wonLeads = (int) ($statusCounts['won'] ?? 0);

            $lostLeads = (int) (
                ($statusCounts['lost'] ?? 0)
                + ($statusCounts['rejected'] ?? 0)
            );

            $activePipeline = $newLeads + $qualifiedLeads;

            /*
             * Lead creation metrics.
             */
            $todayLeads = Lead::query()
                ->where('created_at', '>=', $today)
                ->count();

            $last7DaysLeads = Lead::query()
                ->where('created_at', '>=', $last7Days)
                ->count();

            $last30DaysLeads = Lead::query()
                ->where('created_at', '>=', $last30Days)
                ->count();

            /*
             * Lead source distribution.
             */
            $bySource = Lead::query()
                ->selectRaw(
                    "COALESCE(NULLIF(TRIM(source), ''), 'Unknown') AS source"
                )
                ->selectRaw('COUNT(*) AS count')
                ->groupBy('source')
                ->orderByDesc('count')
                ->get()
                ->map(fn ($row) => [
                    'source' => (string) $row->source,
                    'count' => (int) $row->count,
                ])
                ->values();

            /*
             * Daily lead trend for the last seven calendar days.
             */
            $dailyLeads = Lead::query()
                ->selectRaw('DATE(created_at) AS date')
                ->selectRaw('COUNT(*) AS count')
                ->where('created_at', '>=', $last7Days)
                ->where('created_at', '<=', $now)
                ->groupBy(DB::raw('DATE(created_at)'))
                ->orderBy('date')
                ->get()
                ->keyBy('date');

            $trend = collect(range(0, 6))
                ->map(function (int $offset) use ($last7Days, $dailyLeads) {
                    $date = $last7Days->copy()->addDays($offset);
                    $key = $date->toDateString();
                    $dayData = $dailyLeads->get($key);

                    return [
                        'date' => $key,
                        'label' => $date->format('d M'),
                        'count' => (int) ($dayData->count ?? 0),
                    ];
                })
                ->values();

            /*
             * Latest leads.
             */
            $recentLeads = Lead::query()
                ->latest('created_at')
                ->limit(10)
                ->get([
                    'id',
                    'name',
                    'email',
                    'mobile',
                    'source',
                    'service',
                    'requirement',
                    'status',
                    'created_at',
                ])
                ->map(fn (Lead $lead) => [
                    'id' => $lead->id,
                    'name' => $lead->name,
                    'email' => $lead->email,
                    'mobile' => $lead->mobile,
                    'source' => $lead->source ?: 'Unknown',
                    'service' => $lead->service,
                    'requirement' => $lead->requirement,
                    'status' => $lead->status,
                    'created_at' => $lead->created_at,
                ])
                ->values();

            /*
             * Conversion metrics.
             */
            $conversionRate = $totalLeads > 0
                ? round(($wonLeads / $totalLeads) * 100, 1)
                : 0.0;

            $qualificationRate = $totalLeads > 0
                ? round(
                    (($qualifiedLeads + $wonLeads) / $totalLeads) * 100,
                    1
                )
                : 0.0;

            return response()->json([
                'success' => true,
                'data' => [
                    'overview' => [
                        'total_leads' => $totalLeads,
                        'today_leads' => (int) $todayLeads,
                        'last_7_days' => (int) $last7DaysLeads,
                        'last_30_days' => (int) $last30DaysLeads,
                        'new_leads' => $newLeads,
                        'qualified' => $qualifiedLeads,
                        'converted' => $wonLeads,
                        'lost' => $lostLeads,
                        'active_pipeline' => $activePipeline,
                        'conversion_rate' => $conversionRate,
                        'qualification_rate' => $qualificationRate,
                    ],
                    'by_source' => $bySource,
                    'daily_trend' => $trend,
                    'recent_leads' => $recentLeads,
                    'generated_at' => $now->toISOString(),
                ],
            ]);
        } catch (Throwable $exception) {
            Log::error('Admin analytics request failed.', [
                'exception' => $exception::class,
                'message' => $exception->getMessage(),
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Unable to load analytics at this time.',
            ], 500);
        }
    }
}
