<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AnalyticsEvent extends Model
{
    /**
     * Mass assignable attributes.
     */
    protected $fillable = [
        'analytics_session_id',
        'analytics_page_view_id',
        'event_name',
        'event_category',
        'element_type',
        'element_id',
        'element_text',
        'element_url',
        'event_data',
        'occurred_at',
        'is_conversion',
        'conversion_type',
        'conversion_value',
        'conversion_currency',
    ];

    /**
     * Attribute casting.
     */
    protected function casts(): array
    {
        return [
            'event_data' => 'array',
            'occurred_at' => 'datetime',
            'is_conversion' => 'boolean',
            'conversion_value' => 'decimal:2',
        ];
    }

    /**
     * Get the visitor session associated with this event.
     */
    public function session(): BelongsTo
    {
        return $this->belongsTo(
            AnalyticsSession::class,
            'analytics_session_id'
        );
    }

    /**
     * Get the page view associated with this event.
     */
    public function pageView(): BelongsTo
    {
        return $this->belongsTo(
            AnalyticsPageView::class,
            'analytics_page_view_id'
        );
    }

    /**
     * Scope: retrieve conversion events.
     */
    public function scopeConversions($query)
    {
        return $query->where('is_conversion', true);
    }

    /**
     * Scope: retrieve events by category.
     */
    public function scopeOfCategory($query, string $category)
    {
        return $query->where('event_category', $category);
    }

    /**
     * Scope: retrieve events by name.
     */
    public function scopeOfEvent($query, string $eventName)
    {
        return $query->where('event_name', $eventName);
    }
}