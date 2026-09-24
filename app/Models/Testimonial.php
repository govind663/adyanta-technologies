<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        "client_name",
        "company",
        "designation",
        "review",
        "rating",
        "project_slug",
        "avatar_url",
        "published",
        "order",
    ];

    protected $casts = [
        "rating" => "integer",
        "published" => "boolean",
        "order" => "integer",
    ];
}
