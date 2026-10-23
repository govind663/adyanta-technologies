<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Portfolio extends Model
{
    use HasFactory;

    protected $table = 'portfolios';

    protected $fillable = [
        'name',
        'slug',
        'client',
        'industry',
        'project_type',
        'category',
        'technologies',
        'short_summary',
        'business_problem',
        'project_objective',
        'solution_delivered',
        'modules',
        'workflow',
        'integrations',
        'live_url',
        'verified',
        'featured',
        'published',
        'order',
    ];

    protected function casts(): array
    {
        return [
            'technologies' => 'array',
            'modules' => 'array',
            'integrations' => 'array',
            'verified' => 'boolean',
            'featured' => 'boolean',
            'published' => 'boolean',
            'order' => 'integer',
        ];
    }

    /**
     * Scope: only published portfolio projects.
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    /**
     * Scope: featured portfolio projects.
     */
    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('featured', true);
    }

    /**
     * Scope: verified portfolio projects.
     */
    public function scopeVerified(Builder $query): Builder
    {
        return $query->where('verified', true);
    }

    /**
     * Scope: filter projects by category.
     */
    public function scopeOfCategory(
        Builder $query,
        string $category
    ): Builder {
        return $query->where('category', $category);
    }

    /**
     * Scope: search portfolio fields.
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
                ->where('name', 'like', "%{$search}%")
                ->orWhere('client', 'like', "%{$search}%")
                ->orWhere('industry', 'like', "%{$search}%")
                ->orWhere('project_type', 'like', "%{$search}%")
                ->orWhere('category', 'like', "%{$search}%")
                ->orWhere('short_summary', 'like', "%{$search}%");
        });
    }

    /**
     * Scope: featured projects first, then configured order.
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query
            ->orderByDesc('featured')
            ->orderBy('order')
            ->orderBy('name');
    }
}