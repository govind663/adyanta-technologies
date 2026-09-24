<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            [
                "question" => "What development stack does ADYANTA Technologies specialize in?",
                "answer" => "We specialize in deterministic enterprise stacks: Laravel & PHP on the backend with MySQL/PostgreSQL, React and TypeScript on the frontend, and Linux/AWS containerized infrastructure.",
                "category" => "Technology & Architecture",
                "published" => true,
                "order" => 1,
            ],
            [
                "question" => "How do you ensure data sovereignty and municipal statutory compliance?",
                "answer" => "All public-sector code complies strictly with Indian statutory governance rules, role-based scrutiny matrices, and data residency policies within domestic borders.",
                "category" => "Security & Compliance",
                "published" => true,
                "order" => 2,
            ],
            [
                "question" => "What is the typical timeline for an enterprise ERP or custom portal deployment?",
                "answer" => "Turnaround varies from 6-8 weeks for focused operational portals to 16-24 weeks for full-scale municipal governance systems.",
                "category" => "Project Management",
                "published" => true,
                "order" => 3,
            ]
        ];

        foreach ($faqs as $f) {
            Faq::updateOrCreate(["question" => $f["question"]], $f);
        }
    }
}
