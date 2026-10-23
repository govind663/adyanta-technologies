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
        Schema::create('analytics_events', function (Blueprint $table) {
            $table->id();

            // Visitor session relationship
            $table->foreignId('analytics_session_id')
                ->constrained('analytics_sessions')
                ->cascadeOnDelete();

            // Related page view (optional)
            $table->foreignId('analytics_page_view_id')
                ->nullable()
                ->constrained('analytics_page_views')
                ->nullOnDelete();

            // Event identification
            $table->string('event_name', 100);
            $table->string('event_category', 100)->nullable();

            // Click and interaction details
            $table->string('element_type', 100)->nullable();
            $table->string('element_id', 255)->nullable();
            $table->string('element_text', 255)->nullable();
            $table->text('element_url')->nullable();

            // Additional event properties
            $table->json('event_data')->nullable();

            // Event time
            $table->timestamp('occurred_at')->useCurrent();

            // Conversion tracking
            $table->boolean('is_conversion')->default(false);
            $table->string('conversion_type', 100)->nullable();
            $table->decimal('conversion_value', 12, 2)->nullable();
            $table->char('conversion_currency', 3)->nullable();

            $table->timestamps();

            // Reporting indexes
            $table->index(['event_name', 'occurred_at']);
            $table->index(['analytics_session_id', 'occurred_at']);
            $table->index(['event_category', 'occurred_at']);
            $table->index(['is_conversion', 'occurred_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('analytics_events');
    }
};