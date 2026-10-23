<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'status',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Check whether the user has an administrator role.
     */
    public function isAdmin(): bool
    {
        return in_array($this->role, [
            'Admin',
            'SuperAdmin',
        ], true);
    }

    /**
     * Check whether the account is active.
     *
     * Adjust the accepted values to match your database.
     */
    public function isActive(): bool
    {
        return in_array($this->status, [
            'active',
            'Active',
            '1',
            1,
            true,
        ], true);
    }

    /**
     * Check whether the user can access the admin panel.
     */
    public function canAccessAdmin(): bool
    {
        return $this->isAdmin() && $this->isActive();
    }

    /**
     * Scope: users with administrator roles.
     */
    public function scopeAdmins(Builder $query): Builder
    {
        return $query->whereIn('role', [
            'Admin',
            'SuperAdmin',
        ]);
    }

    /**
     * Scope: active accounts.
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->whereIn('status', [
            'active',
            'Active',
            '1',
            1,
        ]);
    }
}