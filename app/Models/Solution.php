<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Solution extends Model
{
    use HasFactory;

    protected $fillable = [
        "title",
        "slug",
        "category",
        "overview",
        "business_impact",
        "architecture_layers",
        "security_features",
        "use_cases",
        "related_services",
        "published",
        "order",
    ];

    protected $casts = [
        "business_impact" => "array",
        "architecture_layers" => "array",
        "security_features" => "array",
        "use_cases" => "array",
        "related_services" => "array",
        "published" => "boolean",
    ];
}
