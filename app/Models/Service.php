<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    protected $fillable = [
        "title",
        "slug",
        "category",
        "short_desc",
        "overview",
        "business_problems",
        "solution",
        "features",
        "benefits",
        "technologies",
        "process",
        "use_cases",
        "deliverables",
        "faqs",
        "related_services",
        "related_industries",
        "published",
        "order",
    ];

    protected $casts = [
        "business_problems" => "array",
        "features" => "array",
        "benefits" => "array",
        "technologies" => "array",
        "process" => "array",
        "use_cases" => "array",
        "deliverables" => "array",
        "faqs" => "array",
        "related_services" => "array",
        "related_industries" => "array",
        "published" => "boolean",
    ];
}
