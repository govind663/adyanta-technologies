<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AnalyticsPageView extends Model
{
    /**
     * Mass assignable attributes.
     */
    protected $fillable = [
        'analytics_session_id',
        'page_url',
        'page_path',
        'page_title',
        'referrer_url',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'viewed_at',
        'time_on_page_seconds',
        'is_exit_page',
    ];

    /**
     * Attribute casting.
     */
    protected function casts(): array
    {
        return [
            'viewed_at' => 'datetime',
            'time_on_page_seconds' => 'integer',
            'is_exit_page' => 'boolean',
        ];
    }

    /**
     * Get the visitor session associated with this page view.
     */
    public function session(): BelongsTo
    {
        return $this->belongsTo(
            AnalyticsSession::class,
            'analytics_session_id'
        );
    }

    /**
     * Get events associated with this page view.
     */
    public function events(): HasMany
    {
        return $this->hasMany(
            AnalyticsEvent::class,
            'analytics_page_view_id'
        );
    }

    /**
     * Scope: filter page views by path.
     */
    public function scopeForPath(
        Builder $query,
        string $path
    ): Builder {
        return $query->where('page_path', $path);
    }

    /**
     * Scope: filter page views within a date range.
     */
    public function scopeBetweenDates(
        Builder $query,
        $startDate,
        $endDate
    ): Builder {
        return $query->whereBetween('viewed_at', [
            $startDate,
            $endDate,
        ]);
    }

    /**
     * Scope: retrieve exit-page views.
     */
    public function scopeExitPages(Builder $query): Builder
    {
        return $query->where('is_exit_page', true);
    }
}