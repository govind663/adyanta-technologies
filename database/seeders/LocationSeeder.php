<?php

namespace Database\Seeders;

use App\Models\Location;
use Illuminate\Database\Seeder;

class LocationSeeder extends Seeder
{
    public function run(): void
    {
        $locations = [
            [
                "city" => "Kamothe, Navi Mumbai",
                "state" => "Maharashtra",
                "country" => "India",
                "address" => "Sector-34, Kamothe, Navi Mumbai, Maharashtra 410209, India",
                "phone" => "+91 90047 63926",
                "email" => "adyantatechnologiespvtltd@gmail.com",
                "description" => "Corporate Headquarters & Main Software Engineering Delivery Center.",
                "is_headquarters" => true,
                "coordinates" => ["lat" => 19.0144, "lng" => 73.0903],
                "published" => true,
            ]
        ];

        foreach ($locations as $l) {
            Location::updateOrCreate(["city" => $l["city"]], $l);
        }
    }
}
