<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Industry extends Model
{
    use HasFactory;

    protected $fillable = [
        "name",
        "slug",
        "category",
        "overview",
        "challenges",
        "opportunities",
        "use_cases",
        "verified_case_studies",
        "security_standards",
        "published",
        "order",
    ];

    protected $casts = [
        "challenges" => "array",
        "opportunities" => "array",
        "use_cases" => "array",
        "verified_case_studies" => "array",
        "security_standards" => "array",
        "published" => "boolean",
    ];
}
