<?php

namespace App\Services;

use App\Models\Lead;
use Illuminate\Support\Facades\Log;

class LeadNotificationService
{
    public function sendAlert(Lead $lead): void
    {
        // Log lead ingestion
        Log::info("New lead ingested [ID: {$lead->id}]: {$lead->name} - {$lead->email} ({$lead->service})");

        // Webhook or WhatsApp dispatch stub
        // WhatsApp API endpoint placeholder: https://api.whatsapp.com/send?phone=919004763926
    }
}
