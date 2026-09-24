<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GalleryItem extends Model
{
    use HasFactory;

    protected $fillable = [
        "title",
        "category",
        "image_url",
        "alt_text",
        "caption",
        "tags",
        "featured",
        "published",
        "order",
    ];

    protected $casts = [
        "tags" => "array",
        "featured" => "boolean",
        "published" => "boolean",
    ];
}
