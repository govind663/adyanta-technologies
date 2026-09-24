<?php

namespace Database\Seeders;

use App\Models\Portfolio;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                "name" => "PMC Fire Brigade NOC & Compliance System",
                "slug" => "pmc-fire-noc-system",
                "client" => "Panvel Municipal Corporation (PMC)",
                "industry" => "Government & Municipal",
                "project_type" => "Statutory Workflow & Compliance Portal",
                "category" => "Government & Municipal",
                "technologies" => ["Laravel", "MySQL", "Tailwind CSS", "Digital Signatures", "Payment Gateway"],
                "short_summary" => "End-to-end statutory portal for commercial and residential fire safety compliance, scrutiny, and automated certification across Panvel jurisdiction.",
                "live_url" => "https://fire.smartpmc.co.in",
                "verified" => true,
                "featured" => true,
                "published" => true,
                "order" => 1,
            ],
            [
                "name" => "PMC Citizen Grievance & Ward Redressal Portal",
                "slug" => "pmc-citizen-grievance-portal",
                "client" => "Panvel Municipal Corporation (PMC)",
                "industry" => "Government & Municipal",
                "project_type" => "Public Grievance Redressal System",
                "category" => "Government & Municipal",
                "technologies" => ["PHP / Laravel", "PostgreSQL", "React", "SMS Gateway", "GPS Mapping"],
                "short_summary" => "Centralized civic grievance tracking system routing citizen issues to designated ward officers with strict SLA escalation rules.",
                "live_url" => "https://grievance.smartpmc.co.in",
                "verified" => true,
                "featured" => true,
                "published" => true,
                "order" => 2,
            ],
            [
                "name" => "UMC Vendor & Contract Management System",
                "slug" => "umc-vendor-management",
                "client" => "Ulhasnagar Municipal Corporation (UMC)",
                "industry" => "Government & Municipal",
                "project_type" => "Vendor E-Tendering & Invoicing Portal",
                "category" => "Government & Municipal",
                "technologies" => ["Laravel", "MySQL", "Audit Logger", "Document Vault"],
                "short_summary" => "Statutory procurement portal tracking vendor credentials, empanelment certificates, and work order invoicing.",
                "live_url" => "https://vendor.umc.gov.in",
                "verified" => true,
                "featured" => true,
                "published" => true,
                "order" => 3,
            ],
            [
                "name" => "Shiv Shakkti Heavy Process Engineering Catalog & ERP",
                "slug" => "shiv-shakkti-process-equipments",
                "client" => "Shiv Shakkti Process Equipments Pvt. Ltd.",
                "industry" => "Industrial Manufacturing",
                "project_type" => "Heavy Industrial Engineering Platform",
                "category" => "Industrial & Engineering",
                "technologies" => ["Laravel", "Vue.js", "MySQL", "CAD File Ingestion", "Export Engines"],
                "short_summary" => "Comprehensive digital platform managing technical specifications, ASME code calculations, and manufacturing drawings.",
                "live_url" => "https://shivshaktiequipments.com",
                "verified" => true,
                "featured" => true,
                "published" => true,
                "order" => 4,
            ],
            [
                "name" => "Jett4 Critical Infrastructure & Data Center Platform",
                "slug" => "jett4-data-center-construction",
                "client" => "Jett4 Infrastructure",
                "industry" => "Critical Infrastructure",
                "project_type" => "Hyperscale Construction Management System",
                "category" => "Infrastructure & Cloud",
                "technologies" => ["React", "TypeScript", "Laravel", "MySQL", "IoT Telemetry"],
                "short_summary" => "Project management and quality audit system for hyperscale data center facility construction.",
                "live_url" => "https://jett4.com",
                "verified" => true,
                "featured" => true,
                "published" => true,
                "order" => 5,
            ]
        ];

        foreach ($projects as $p) {
            Portfolio::updateOrCreate(["slug" => $p["slug"]], $p);
        }
    }
}
