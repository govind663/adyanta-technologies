<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $articles = [
            [
                "title" => "Architecting High-Concurrency Public Portals for Indian Municipal Bodies",
                "slug" => "architecting-high-concurrency-municipal-portals",
                "category" => "E-Governance Architecture",
                "author" => "ADYANTA Systems Engineering Group",
                "published_date" => "September 2026",
                "read_time" => "7 min read",
                "excerpt" => "Technical principles of session isolation, database read-replicas, and statutory audit logging during peak application deadlines.",
                "content" => "Public sector digital platforms in India face unique engineering constraints...",
                "tags" => ["E-Governance", "Laravel", "MySQL", "High Availability"],
                "published" => true,
                "featured" => true,
            ],
            [
                "title" => "Eliminating AI Hallucinations in B2B Customer Inquiries via Grounded RAG",
                "slug" => "grounded-rag-enterprise-chatbots",
                "category" => "Artificial Intelligence",
                "author" => "Chief Technical Officer, ADYANTA",
                "published_date" => "August 2026",
                "read_time" => "6 min read",
                "excerpt" => "Why generative AI without deterministic company knowledge constraints damages B2B trust, and how vector gating solves it.",
                "content" => "Deploying AI in enterprise contexts requires strict boundaries...",
                "tags" => ["AI", "RAG", "Enterprise Software", "Machine Learning"],
                "published" => true,
                "featured" => true,
            ],
        ];

        foreach ($articles as $a) {
            Article::updateOrCreate(["slug" => $a["slug"]], $a);
        }
    }
}
