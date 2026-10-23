<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'category',
        'short_desc',
        'overview',
        'business_problems',
        'solution',
        'features',
        'benefits',
        'technologies',
        'process',
        'use_cases',
        'deliverables',
        'faqs',
        'related_services',
        'related_industries',
        'published',
        'order',
    ];

    protected function casts(): array
    {
        return [
            'business_problems' => 'array',
            'features' => 'array',
            'benefits' => 'array',
            'technologies' => 'array',
            'process' => 'array',
            'use_cases' => 'array',
            'deliverables' => 'array',
            'faqs' => 'array',
            'related_services' => 'array',
            'related_industries' => 'array',
            'published' => 'boolean',
            'order' => 'integer',
        ];
    }

    /**
     * Scope: only published services.
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    /**
     * Scope: filter services by category.
     */
    public function scopeOfCategory(
        Builder $query,
        string $category
    ): Builder {
        return $query->where('category', $category);
    }

    /**
     * Scope: search service fields.
     */
    public function scopeSearch(
        Builder $query,
        string $search
    ): Builder {
        $search = trim($search);

        if ($search === '') {
            return $query;
        }

        return $query->where(function (Builder $subQuery) use ($search) {
            $subQuery
                ->where('title', 'like', "%{$search}%")
                ->orWhere('category', 'like', "%{$search}%")
                ->orWhere('short_desc', 'like', "%{$search}%")
                ->orWhere('overview', 'like', "%{$search}%");
        });
    }

    /**
     * Scope: consistent service ordering.
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query
            ->orderBy('order')
            ->orderBy('title');
    }
}