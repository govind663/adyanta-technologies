<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'mobile',
        'company',
        'service',
        'industry',
        'budget',
        'timeline',
        'location',
        'source',
        'page_url',
        'utm_campaign',
        'utm_source',
        'utm_medium',
        'status',
        'priority',
        'assigned_to',
        'notes',
        'requirement',
        'activity_log',
    ];

    protected function casts(): array
    {
        return [
            'activity_log' => 'array',
            'assigned_to' => 'integer',
        ];
    }

    /**
     * Scope: filter leads by status.
     */
    public function scopeOfStatus(
        Builder $query,
        string $status
    ): Builder {
        return $query->where('status', $status);
    }

    /**
     * Scope: filter leads by priority.
     */
    public function scopeOfPriority(
        Builder $query,
        string $priority
    ): Builder {
        return $query->where('priority', $priority);
    }

    /**
     * Scope: search leads by common contact fields.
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
                ->orWhere('email', 'like', "%{$search}%")
                ->orWhere('mobile', 'like', "%{$search}%")
                ->orWhere('company', 'like', "%{$search}%")
                ->orWhere('service', 'like', "%{$search}%");
        });
    }

    /**
     * Scope: latest leads first.
     */
    public function scopeLatestFirst(Builder $query): Builder
    {
        return $query
            ->orderByDesc('created_at')
            ->orderByDesc('id');
    }
}