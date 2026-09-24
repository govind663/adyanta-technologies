<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("leads", function (Blueprint $table) {
            $table->id();
            $table->string("name");
            $table->string("email");
            $table->string("mobile");
            $table->string("company")->nullable();
            $table->string("service")->nullable();
            $table->string("industry")->nullable();
            $table->string("budget")->nullable();
            $table->string("timeline")->nullable();
            $table->string("location")->nullable();
            $table->string("source")->default("Website");
            $table->text("page_url")->nullable();
            $table->string("utm_campaign")->nullable();
            $table->string("utm_source")->nullable();
            $table->string("utm_medium")->nullable();
            $table->string("status")->default("New"); // New, Contacted, Qualified, Proposal, Negotiation, Won, Lost, Spam, Closed
            $table->string("priority")->default("Medium"); // Low, Medium, High, Urgent
            $table->string("assigned_to")->nullable();
            $table->text("notes")->nullable();
            $table->text("requirement")->nullable();
            $table->json("activity_log")->nullable();
            $table->timestamps();

            $table->index("status");
            $table->index("email");
            $table->index("created_at");
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("leads");
    }
};
