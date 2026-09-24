<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            ServiceSeeder::class,
            PortfolioSeeder::class,
            IndustrySeeder::class,
            SolutionSeeder::class,
            ArticleSeeder::class,
            GallerySeeder::class,
            TestimonialSeeder::class,
            FaqSeeder::class,
            LocationSeeder::class,
            SettingSeeder::class,
        ]);
    }
}
