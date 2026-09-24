<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create("locations", function (Blueprint $table) {
            $table->id();
            $table->string("city");
            $table->string("state");
            $table->string("country")->default("India");
            $table->text("address");
            $table->string("phone");
            $table->string("email");
            $table->text("description")->nullable();
            $table->boolean("is_headquarters")->default(false);
            $table->json("coordinates")->nullable();
            $table->boolean("published")->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists("locations");
    }
};
