<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Solution extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'category',
        'overview',
        'business_impact',
        'architecture_layers',
        'security_features',
        'use_cases',
        'related_services',
        'published',
        'order',
    ];

    protected function casts(): array
    {
        return [
            'business_impact' => 'array',
            'architecture_layers' => 'array',
            'security_features' => 'array',
            'use_cases' => 'array',
            'related_services' => 'array',
            'published' => 'boolean',
            'order' => 'integer',
        ];
    }

    /**
     * Scope: only published solutions.
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    /**
     * Scope: filter solutions by category.
     */
    public function scopeOfCategory(
        Builder $query,
        string $category
    ): Builder {
        return $query->where('category', $category);
    }

    /**
     * Scope: search solution fields.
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
                ->orWhere('overview', 'like', "%{$search}%");
        });
    }

    /**
     * Scope: consistent solution ordering.
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query
            ->orderBy('order')
            ->orderBy('title');
    }
}