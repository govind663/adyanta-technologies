<?php

namespace Database\Seeders;

use App\Models\Industry;
use Illuminate\Database\Seeder;

class IndustrySeeder extends Seeder
{
    public function run(): void
    {
        $industries = [
            ["name" => "Government & Municipal Corporations", "slug" => "government-municipal", "category" => "Public Sector", "overview" => "Secure, statutory digital governance portals and grievance redressal workflows.", "verified_case_studies" => ["pmc-fire-noc-system", "pmc-citizen-grievance-portal", "umc-vendor-management"], "published" => true, "order" => 1],
            ["name" => "Heavy Engineering & Manufacturing", "slug" => "manufacturing-engineering", "category" => "Industrial", "overview" => "Production scheduling, ASME fabrication tracking, and BOM management.", "verified_case_studies" => ["shiv-shakkti-process-equipments"], "published" => true, "order" => 2],
            ["name" => "Critical Infrastructure & Data Centers", "slug" => "critical-infrastructure", "category" => "Engineering", "overview" => "Construction auditability, power telemetry, and contractor tracking.", "verified_case_studies" => ["jett4-data-center-construction"], "published" => true, "order" => 3],
            ["name" => "Healthcare & Pharmaceutical Logistics", "slug" => "healthcare-pharma", "category" => "Life Sciences", "overview" => "HIPAA/GAMP5 compliant supply chain and patient record portals.", "verified_case_studies" => [], "published" => true, "order" => 4],
            ["name" => "BFSI & Fintech Platforms", "slug" => "bfsi-fintech", "category" => "Financial Services", "overview" => "PCI-DSS compliant transactional ledgers and audit-ready accounting modules.", "verified_case_studies" => [], "published" => true, "order" => 5],
        ];

        foreach ($industries as $i) {
            Industry::updateOrCreate(["slug" => $i["slug"]], $i);
        }
    }
}
