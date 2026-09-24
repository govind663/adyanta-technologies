<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("industries", function (Blueprint $table) {
            $table->id();
            $table->string("name");
            $table->string("slug")->unique();
            $table->string("category");
            $table->longText("overview")->nullable();
            $table->json("challenges")->nullable();
            $table->json("opportunities")->nullable();
            $table->json("use_cases")->nullable();
            $table->json("verified_case_studies")->nullable();
            $table->json("security_standards")->nullable();
            $table->boolean("published")->default(true);
            $table->integer("order")->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("industries");
    }
};
