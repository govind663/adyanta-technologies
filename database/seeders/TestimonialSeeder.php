<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    public function run(): void
    {
        $reviews = [
            [
                "client_name" => "Executive Engineering Team",
                "company" => "Shiv Shakkti Process Equipments Pvt. Ltd.",
                "designation" => "Process Equipment & Manufacturing Division",
                "review" => "ADYANTA Technologies architected our digital process equipment engineering platform with precision. The calculation modules and catalog workflows operate flawlessly.",
                "rating" => 5,
                "project_slug" => "shiv-shakkti-process-equipments",
                "published" => true,
                "order" => 1,
            ],
            [
                "client_name" => "Infrastructure Directorate",
                "company" => "Jett4 Infrastructure",
                "designation" => "Critical Data Center Infrastructure",
                "review" => "The portal delivered by ADYANTA provides verifiable reliability for our data center construction monitoring across mission-critical phases.",
                "rating" => 5,
                "project_slug" => "jett4-data-center-construction",
                "published" => true,
                "order" => 2,
            ],
        ];

        foreach ($reviews as $r) {
            Testimonial::updateOrCreate(["company" => $r["company"]], $r);
        }
    }
}
