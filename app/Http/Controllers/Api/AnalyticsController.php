<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AnalyticsController extends Controller
{
    public function stats(): JsonResponse
    {
        $totalLeads = Lead::count();
        $newLeads = Lead::where("status", "New")->count();
        $qualifiedLeads = Lead::where("status", "Qualified")->count();
        $convertedLeads = Lead::where("status", "Won")->count();

        $bySource = Lead::selectRaw("source, count(*) as count")
            ->groupBy("source")
            ->pluck("count", "source");

        return response()->json([
            "overview" => [
                "total_leads" => $totalLeads,
                "new_leads" => $newLeads,
                "qualified" => $qualifiedLeads,
                "converted" => $convertedLeads,
                "conversion_rate" => $totalLeads > 0 ? round(($convertedLeads / $totalLeads) * 100, 1) : 0,
            ],
            "by_source" => $bySource,
        ]);
    }
}
