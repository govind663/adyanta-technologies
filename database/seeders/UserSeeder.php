<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ["email" => "admin@adyanta.com"],
            [
                "name" => "ADYANTA System Administrator",
                "password" => Hash::make("admin123"),
                "role" => "SuperAdmin",
                "status" => "Active",
            ]
        );

        User::updateOrCreate(
            ["email" => "sales@adyanta.com"],
            [
                "name" => "ADYANTA Enterprise Sales Lead",
                "password" => Hash::make("admin123"),
                "role" => "Sales",
                "status" => "Active",
            ]
        );
    }
}
