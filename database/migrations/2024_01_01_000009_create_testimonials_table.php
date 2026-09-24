<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("testimonials", function (Blueprint $table) {
            $table->id();
            $table->string("client_name");
            $table->string("company");
            $table->string("designation");
            $table->text("review");
            $table->unsignedTinyInteger("rating")->default(5);
            $table->string("project_slug")->nullable();
            $table->string("avatar_url")->nullable();
            $table->boolean("published")->default(true);
            $table->integer("order")->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("testimonials");
    }
};
