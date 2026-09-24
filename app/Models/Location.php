<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    use HasFactory;

    protected $fillable = [
        "city",
        "state",
        "country",
        "address",
        "phone",
        "email",
        "description",
        "is_headquarters",
        "coordinates",
        "published",
    ];

    protected $casts = [
        "coordinates" => "array",
        "is_headquarters" => "boolean",
        "published" => "boolean",
    ];
}
