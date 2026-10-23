<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Industry extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'category',
        'overview',
        'challenges',
        'opportunities',
        'use_cases',
        'verified_case_studies',
        'security_standards',
        'published',
        'order',
    ];

    protected function casts(): array
    {
        return [
            'challenges' => 'array',
            'opportunities' => 'array',
            'use_cases' => 'array',
            'verified_case_studies' => 'array',
            'security_standards' => 'array',
            'published' => 'boolean',
            'order' => 'integer',
        ];
    }

    /**
     * Scope: only published industries.
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    /**
     * Scope: filter industries by category.
     */
    public function scopeOfCategory(
        Builder $query,
        string $category
    ): Builder {
        return $query->where('category', $category);
    }

    /**
     * Scope: search by name, category, or overview.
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
                ->orWhere('category', 'like', "%{$search}%")
                ->orWhere('overview', 'like', "%{$search}%");
        });
    }

    /**
     * Scope: consistent display order.
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query
            ->orderBy('order')
            ->orderBy('name');
    }
}