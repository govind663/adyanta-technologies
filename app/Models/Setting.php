<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
        'group',
    ];

    protected function casts(): array
    {
        return [
            'value' => 'array',
        ];
    }

    /**
     * Scope: filter settings by group.
     */
    public function scopeOfGroup(
        Builder $query,
        string $group
    ): Builder {
        return $query->where('group', $group);
    }

    /**
     * Scope: find a setting by its key.
     */
    public function scopeWithKey(
        Builder $query,
        string $key
    ): Builder {
        return $query->where('key', $key);
    }
}