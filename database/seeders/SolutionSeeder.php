<?php

namespace Database\Seeders;

use App\Models\Solution;
use Illuminate\Database\Seeder;

class SolutionSeeder extends Seeder
{
    public function run(): void
    {
        $solutions = [
            ["title" => "Enterprise Resource Planning (ERP)", "slug" => "enterprise-erp", "category" => "Operations", "overview" => "Modular ERP backends connecting procurement, finance, inventory, and payroll.", "published" => true, "order" => 1],
            ["title" => "Citizen Service Delivery & E-Gov", "slug" => "citizen-service-delivery", "category" => "E-Governance", "overview" => "High-concurrency civic portals with multi-level bureaucratic approval matrices.", "published" => true, "order" => 2],
            ["title" => "Grounded Conversational AI", "slug" => "grounded-conversational-ai", "category" => "AI & Automation", "overview" => "Hallucination-resistant chatbots with instant WhatsApp human handoff.", "published" => true, "order" => 3],
        ];

        foreach ($solutions as $s) {
            Solution::updateOrCreate(["slug" => $s["slug"]], $s);
        }
    }
}
