<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("services", function (Blueprint $table) {
            $table->id();
            $table->string("title");
            $table->string("slug")->unique();
            $table->string("category");
            $table->text("short_desc")->nullable();
            $table->longText("overview")->nullable();
            $table->json("business_problems")->nullable();
            $table->text("solution")->nullable();
            $table->json("features")->nullable();
            $table->json("benefits")->nullable();
            $table->json("technologies")->nullable();
            $table->json("process")->nullable();
            $table->json("use_cases")->nullable();
            $table->json("deliverables")->nullable();
            $table->json("faqs")->nullable();
            $table->json("related_services")->nullable();
            $table->json("related_industries")->nullable();
            $table->boolean("published")->default(true);
            $table->integer("order")->default(0);
            $table->timestamps();

            $table->index("slug");
            $table->index("category");
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("services");
    }
};
