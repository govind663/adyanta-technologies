<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("portfolios", function (Blueprint $table) {
            $table->id();
            $table->string("name");
            $table->string("slug")->unique();
            $table->string("client");
            $table->string("industry");
            $table->string("project_type");
            $table->string("category");
            $table->json("technologies")->nullable();
            $table->text("short_summary");
            $table->text("business_problem")->nullable();
            $table->text("project_objective")->nullable();
            $table->longText("solution_delivered")->nullable();
            $table->json("modules")->nullable();
            $table->text("workflow")->nullable();
            $table->json("integrations")->nullable();
            $table->string("live_url")->nullable();
            $table->boolean("verified")->default(true);
            $table->boolean("featured")->default(false);
            $table->boolean("published")->default(true);
            $table->integer("order")->default(0);
            $table->timestamps();

            $table->index("slug");
            $table->index("client");
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("portfolios");
    }
};
