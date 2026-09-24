<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("articles", function (Blueprint $table) {
            $table->id();
            $table->string("title");
            $table->string("slug")->unique();
            $table->string("category");
            $table->string("author")->default("ADYANTA Engineering Lead");
            $table->string("published_date");
            $table->string("read_time")->default("5 min");
            $table->text("excerpt");
            $table->longText("content");
            $table->json("tags")->nullable();
            $table->boolean("published")->default(true);
            $table->boolean("featured")->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("articles");
    }
};
