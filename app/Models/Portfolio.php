<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Portfolio extends Model
{
    use HasFactory;

    protected $table = "portfolios";

    protected $fillable = [
        "name",
        "slug",
        "client",
        "industry",
        "project_type",
        "category",
        "technologies",
        "short_summary",
        "business_problem",
        "project_objective",
        "solution_delivered",
        "modules",
        "workflow",
        "integrations",
        "live_url",
        "verified",
        "featured",
        "published",
        "order",
    ];

    protected $casts = [
        "technologies" => "array",
        "modules" => "array",
        "integrations" => "array",
        "verified" => "boolean",
        "featured" => "boolean",
        "published" => "boolean",
    ];
}
