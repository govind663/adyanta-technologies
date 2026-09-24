<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            "company_name" => "ADYANTA Technologies Pvt. Ltd.",
            "tagline" => "FROM ORIGIN TO INFINITY",
            "phone" => "+91 90047 63926",
            "whatsapp" => "+91 90047 63926",
            "email" => "adyantatechnologiespvtltd@gmail.com",
            "address" => "Kamothe, Sector-34, Navi Mumbai, Maharashtra, India",
            "social_links" => [
                "linkedin" => "https://linkedin.com/company/adyanta-technologies",
                "facebook" => "https://facebook.com/adyantatechnologies",
                "instagram" => "https://instagram.com/adyantatechnologies",
                "twitter" => "https://twitter.com/adyantatech",
            ],
            "business_hours" => "Mon-Sat: 09:00 - 19:00 IST",
        ];

        foreach ($settings as $k => $v) {
            Setting::updateOrCreate(["key" => $k], ["value" => $v, "group" => "general"]);
        }
    }
}
