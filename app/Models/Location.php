<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Location extends Model
{
    use HasFactory;

    protected $fillable = [
        'city',
        'state',
        'country',
        'address',
        'phone',
        'email',
        'description',
        'is_headquarters',
        'coordinates',
        'published',
    ];

    protected function casts(): array
    {
        return [
            'coordinates' => 'array',
            'is_headquarters' => 'boolean',
            'published' => 'boolean',
        ];
    }

    /**
     * Scope: only published locations.
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('published', true);
    }

    /**
     * Scope: headquarters locations.
     */
    public function scopeHeadquarters(Builder $query): Builder
    {
        return $query->where('is_headquarters', true);
    }

    /**
     * Scope: filter by country.
     */
    public function scopeOfCountry(
        Builder $query,
        string $country
    ): Builder {
        return $query->where('country', $country);
    }

    /**
     * Scope: filter by state.
     */
    public function scopeOfState(
        Builder $query,
        string $state
    ): Builder {
        return $query->where('state', $state);
    }

    /**
     * Scope: search location and contact details.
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
                ->where('city', 'like', "%{$search}%")
                ->orWhere('state', 'like', "%{$search}%")
                ->orWhere('country', 'like', "%{$search}%")
                ->orWhere('address', 'like', "%{$search}%");
        });
    }

    /**
     * Scope: headquarters first, then city alphabetically.
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query
            ->orderByDesc('is_headquarters')
            ->orderBy('city');
    }
}