<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        'client_name',
        'company',
        'designation',
        'review',
        'rating',
        'project_slug',
        'avatar_url',
        'published',
        'order',
    ];

    protected function casts(): array
    {
        return [
            'rating' => 'integer',
            'published' => 'boolean',
            'order' => 'integer',
        ];
    }

    /**
     * Scope: only published testimonials.
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    /**
     * Scope: filter testimonials by rating.
     */
    public function scopeWithRating(
        Builder $query,
        int $rating
    ): Builder {
        return $query->where('rating', $rating);
    }

    /**
     * Scope: filter testimonials by project slug.
     */
    public function scopeForProject(
        Builder $query,
        string $slug
    ): Builder {
        return $query->where('project_slug', $slug);
    }

    /**
     * Scope: search testimonial content.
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
                ->where('client_name', 'like', "%{$search}%")
                ->orWhere('company', 'like', "%{$search}%")
                ->orWhere('designation', 'like', "%{$search}%")
                ->orWhere('review', 'like', "%{$search}%");
        });
    }

    /**
     * Scope: configured order, then newest first.
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query
            ->orderBy('order')
            ->orderByDesc('created_at');
    }
}