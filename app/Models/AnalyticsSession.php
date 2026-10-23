<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AnalyticsSession extends Model
{
    /**
     * Mass assignable attributes.
     */
    protected $fillable = [
        'visitor_id',
        'session_id',
        'ip_address',
        'user_agent',
        'device_type',
        'browser',
        'operating_system',
        'landing_page',
        'referrer_url',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'started_at',
        'last_activity_at',
        'ended_at',
        'duration_seconds',
        'page_views',
        'user_id',
    ];

    /**
     * Attribute casting.
     */
    protected function casts(): array
    {
        return [
            'started_at' => 'datetime',
            'last_activity_at' => 'datetime',
            'ended_at' => 'datetime',
            'duration_seconds' => 'integer',
            'page_views' => 'integer',
        ];
    }

    /**
     * Get all page views for this session.
     */
    public function pageViews(): HasMany
    {
        return $this->hasMany(
            AnalyticsPageView::class,
            'analytics_session_id'
        );
    }

    /**
     * Get all events for this session.
     */
    public function events(): HasMany
    {
        return $this->hasMany(
            AnalyticsEvent::class,
            'analytics_session_id'
        );
    }

    /**
     * Get the authenticated user associated with this session.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scope: filter sessions by visitor ID.
     */
    public function scopeForVisitor(
        Builder $query,
        string $visitorId
    ): Builder {
        return $query->where('visitor_id', $visitorId);
    }

    /**
     * Scope: retrieve sessions started within a date range.
     */
    public function scopeBetweenDates(
        Builder $query,
        $startDate,
        $endDate
    ): Builder {
        return $query->whereBetween('started_at', [
            $startDate,
            $endDate,
        ]);
    }

    /**
     * Scope: retrieve sessions associated with a device type.
     */
    public function scopeForDevice(
        Builder $query,
        string $deviceType
    ): Builder {
        return $query->where('device_type', $deviceType);
    }

    /**
     * Scope: retrieve sessions associated with a traffic source.
     */
    public function scopeForSource(
        Builder $query,
        string $source
    ): Builder {
        return $query->where('utm_source', $source);
    }

    /**
     * Scope: retrieve sessions belonging to authenticated users.
     */
    public function scopeAuthenticated(Builder $query): Builder
    {
        return $query->whereNotNull('user_id');
    }

    /**
     * Scope: retrieve sessions belonging to guests.
     */
    public function scopeGuests(Builder $query): Builder
    {
        return $query->whereNull('user_id');
    }
}