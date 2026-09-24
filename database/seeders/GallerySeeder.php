<?php

namespace Database\Seeders;

use App\Models\GalleryItem;
use Illuminate\Database\Seeder;

class GallerySeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                "title" => "Cloud Infrastructure & High-Availability Servers",
                "category" => "Cloud",
                "image_url" => "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
                "alt_text" => "ADYANTA Cloud Server Racks and High-Availability Clustering",
                "caption" => "Mission-critical server racks and redundant cluster architecture.",
                "featured" => true,
                "published" => true,
                "order" => 1,
            ],
            [
                "title" => "Software Engineering & Architecture Sprint",
                "category" => "Software",
                "image_url" => "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop",
                "alt_text" => "Software Engineers designing system data models and architecture",
                "caption" => "Engineering sprint session planning database schemas.",
                "featured" => true,
                "published" => true,
                "order" => 2,
            ],
            [
                "title" => "Municipal Corporation Civic Portal Deployment",
                "category" => "Government",
                "image_url" => "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
                "alt_text" => "Government civic services portal presentation and deployment",
                "caption" => "Live deployment verification for municipal e-governance platform.",
                "featured" => true,
                "published" => true,
                "order" => 3,
            ]
        ];

        foreach ($items as $item) {
            GalleryItem::updateOrCreate(["title" => $item["title"]], $item);
        }
    }
}
