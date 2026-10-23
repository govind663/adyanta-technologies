<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'category',
        'author',
        'published_date',
        'read_time',
        'excerpt',
        'content',
        'tags',
        'published',
        'featured',
    ];

    protected function casts(): array
    {
        return [
            'published_date' => 'date',
            'read_time' => 'integer',
            'tags' => 'array',
            'published' => 'boolean',
            'featured' => 'boolean',
        ];
    }

    /**
     * Scope: only published articles.
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    /**
     * Scope: featured articles.
     */
    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('featured', true);
    }

    /**
     * Scope: latest articles first.
     */
    public function scopeLatestPublished(Builder $query): Builder
    {
        return $query
            ->where('published', true)
            ->orderByDesc('published_date')
            ->orderByDesc('created_at');
    }
}