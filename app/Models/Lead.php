<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    use HasFactory;

    protected $fillable = [
        "name",
        "email",
        "mobile",
        "company",
        "service",
        "industry",
        "budget",
        "timeline",
        "location",
        "source",
        "page_url",
        "utm_campaign",
        "utm_source",
        "utm_medium",
        "status",
        "priority",
        "assigned_to",
        "notes",
        "requirement",
        "activity_log",
    ];

    protected $casts = [
        "activity_log" => "array",
    ];
}
