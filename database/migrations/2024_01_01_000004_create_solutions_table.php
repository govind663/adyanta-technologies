<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("solutions", function (Blueprint $table) {
            $table->id();
            $table->string("title");
            $table->string("slug")->unique();
            $table->string("category");
            $table->longText("overview")->nullable();
            $table->json("business_impact")->nullable();
            $table->json("architecture_layers")->nullable();
            $table->json("security_features")->nullable();
            $table->json("use_cases")->nullable();
            $table->json("related_services")->nullable();
            $table->boolean("published")->default(true);
            $table->integer("order")->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("solutions");
    }
};
