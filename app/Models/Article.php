<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        "title",
        "slug",
        "category",
        "author",
        "published_date",
        "read_time",
        "excerpt",
        "content",
        "tags",
        "published",
        "featured",
    ];

    protected $casts = [
        "tags" => "array",
        "published" => "boolean",
        "featured" => "boolean",
    ];
}
