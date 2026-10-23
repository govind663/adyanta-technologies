<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('analytics_page_views', function (Blueprint $table) {
            $table->id();

            // Link to visitor session
            $table->foreignId('analytics_session_id')
                ->constrained('analytics_sessions')
                ->cascadeOnDelete();

            // Page information
            $table->text('page_url');
            $table->string('page_path', 512)->nullable();
            $table->string('page_title', 500)->nullable();

            // Referrer and traffic source
            $table->text('referrer_url')->nullable();
            $table->string('utm_source')->nullable();
            $table->string('utm_medium')->nullable();
            $table->string('utm_campaign')->nullable();

            // Page timing
            $table->timestamp('viewed_at')->useCurrent()->index();
            $table->unsignedInteger('time_on_page_seconds')->default(0);

            // Optional exit-page marker
            $table->boolean('is_exit_page')->default(false);

            $table->timestamps();

            // Reporting indexes
            $table->index(['analytics_session_id', 'viewed_at']);
            $table->index(['page_path', 'viewed_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('analytics_page_views');
    }
};