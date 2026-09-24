<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("gallery_items", function (Blueprint $table) {
            $table->id();
            $table->string("title");
            $table->string("category");
            $table->text("image_url");
            $table->string("alt_text");
            $table->string("caption")->nullable();
            $table->json("tags")->nullable();
            $table->boolean("featured")->default(false);
            $table->boolean("published")->default(true);
            $table->integer("order")->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("gallery_items");
    }
};
