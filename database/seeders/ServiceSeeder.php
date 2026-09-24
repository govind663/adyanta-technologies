<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                "title" => "Custom Software Architecture & Development",
                "slug" => "custom-software-development",
                "category" => "Enterprise Software",
                "short_desc" => "Deterministic, high-throughput bespoke software architectures designed specifically for mission-critical enterprise workflows.",
                "overview" => "ADYANTA Technologies engineers custom software platforms that replace fragmented spreadsheets and legacy monolithic barriers with deterministic, auditable transactional workflows.",
                "technologies" => ["PHP / Laravel", "React", "TypeScript", "MySQL", "PostgreSQL", "Docker", "Redis"],
                "published" => true,
                "order" => 1,
            ],
            [
                "title" => "Laravel & PHP Enterprise Engineering",
                "slug" => "laravel-development",
                "category" => "Backend & Frameworks",
                "short_desc" => "Enterprise-grade Laravel frameworks powering state e-governance, high-concurrency public utilities, and auditable ERP backends.",
                "overview" => "Specialized Laravel engineering optimized for sub-100ms response latencies, strict queue isolation, and tamper-evident audit trails.",
                "technologies" => ["Laravel 11/12/13", "PHP 8.3+", "MySQL", "Redis Queues", "Inertia.js", "Docker"],
                "published" => true,
                "order" => 2,
            ],
            [
                "title" => "React & TypeScript Frontend Systems",
                "slug" => "react-typescript-development",
                "category" => "Frontend & UI/UX",
                "short_desc" => "Responsive, accessible, and type-safe frontends built for complex administrative dashboards and citizen portals.",
                "overview" => "Production UI engineering using modern React, TypeScript, and shadcn/Tailwind design systems compliant with WCAG accessibility standards.",
                "technologies" => ["React 19", "TypeScript", "Tailwind CSS", "Vite", "Zustand"],
                "published" => true,
                "order" => 3,
            ],
            [
                "title" => "Grounded AI & Conversational Automation",
                "slug" => "ai-chatbot-solutions",
                "category" => "Artificial Intelligence",
                "short_desc" => "Enterprise conversational agents backed by deterministic retrieval mechanisms and strict hallucination guardrails.",
                "overview" => "We engineer intelligent AI workflows anchored to corporate knowledge bases, preventing fabrication and seamlessly escalating to human executives.",
                "technologies" => ["Retrieval Augmented Generation", "Python", "Vector Embeddings", "FastAPI", "OpenAI / Claude API"],
                "published" => true,
                "order" => 4,
            ],
            [
                "title" => "E-Governance & Public Sector Platforms",
                "slug" => "e-governance-systems",
                "category" => "Civic Technology",
                "short_desc" => "Mission-critical municipal platforms for citizen grievance resolution, statutory NOC processing, and fiscal reconciliation.",
                "overview" => "Tested across civic bodies such as Panvel Municipal Corporation (PMC) and Ulhasnagar Municipal Corporation (UMC) handling citizen services.",
                "technologies" => ["Laravel", "MySQL", "Role-Based Access Control", "SMS/Payment Integration", "PDF Signatures"],
                "published" => true,
                "order" => 5,
            ]
        ];

        foreach ($services as $s) {
            Service::updateOrCreate(["slug" => $s["slug"]], $s);
        }
    }
}
