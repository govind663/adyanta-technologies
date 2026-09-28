<?php

namespace App\Services;

use App\Models\Lead;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class LeadNotificationService
{
    /**
     * Send internal notification for a newly created lead.
     */
    public function sendAlert(Lead $lead): void
    {
        $name = $this->value($lead->name);
        $email = $this->value($lead->email);
        $phone = $this->value(
            $lead->phone ?? $lead->mobile ?? null
        );
        $service = $this->value(
            $lead->service ?? null,
            'General Enquiry'
        );
        $source = $this->value(
            $lead->source ?? null,
            'Website'
        );
        $requirement = $this->value(
            $lead->message
                ?? $lead->requirement
                ?? $lead->description
                ?? null,
            'No requirement details provided.'
        );
        $company = $this->value(
            $lead->company ?? null
        );
        $priority = $this->value(
            $lead->priority ?? null,
            'Normal'
        );

        /*
         * Log lead ingestion.
         */
        Log::info(
            'New lead ingested.',
            [
                'lead_id' => $lead->id,
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'service' => $service,
                'source' => $source,
                'priority' => $priority,
            ]
        );

        /*
         * Internal notification recipient.
         *
         * Recommended .env:
         * LEAD_NOTIFICATION_EMAIL=adyantatechnologiespvtltd@gmail.com
         */
        $recipient = trim(
            (string) config(
                'services.leads.notification_email',
                env(
                    'LEAD_NOTIFICATION_EMAIL',
                    'adyantatechnologiespvtltd@gmail.com'
                )
            )
        );

        if ($recipient === '') {
            Log::warning(
                'Lead notification skipped: recipient email is not configured.',
                [
                    'lead_id' => $lead->id,
                ]
            );

            return;
        }

        $subjectPrefix = strtolower($priority) === 'high'
            ? '[HIGH PRIORITY] '
            : '';

        $subject = $subjectPrefix
            . 'New ADYANTA Lead - '
            . $service
            . ' - '
            . ($name !== '' ? $name : 'Website Visitor');

        $body = $this->buildNotificationBody(
            $lead,
            [
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'service' => $service,
                'source' => $source,
                'requirement' => $requirement,
                'company' => $company,
                'priority' => $priority,
            ]
        );

        /*
         * Send email notification.
         */
        try {
            Mail::raw(
                $body,
                function ($message) use (
                    $recipient,
                    $subject,
                    $name,
                    $email
                ): void {
                    $message
                        ->to($recipient)
                        ->subject($subject);

                    /*
                     * Allow the team to reply directly to the lead.
                     */
                    if (
                        $email !== ''
                        && filter_var(
                            $email,
                            FILTER_VALIDATE_EMAIL
                        )
                    ) {
                        $message->replyTo(
                            $email,
                            $name !== '' ? $name : null
                        );
                    }
                }
            );

            Log::info(
                'Lead notification email sent.',
                [
                    'lead_id' => $lead->id,
                    'recipient' => $recipient,
                    'source' => $source,
                ]
            );
        } catch (Throwable $exception) {
            /*
             * Lead creation should not fail only because
             * notification delivery failed.
             */
            Log::error(
                'Lead notification email failed.',
                [
                    'lead_id' => $lead->id,
                    'recipient' => $recipient,
                    'source' => $source,
                    'error' => $exception->getMessage(),
                ]
            );
        }

        /*
         * Future notification channels.
         *
         * WhatsApp / webhook dispatch can be added here without
         * changing the calling controller/service contract.
         */
        $this->queueAdditionalNotifications($lead);
    }

    /**
     * Build the internal lead notification email body.
     */
    protected function buildNotificationBody(
        Lead $lead,
        array $data
    ): string {
        $lines = [
            'NEW ADYANTA TECHNOLOGIES LEAD',
            str_repeat('=', 48),
            '',
            'Lead ID     : ' . ($lead->id ?? '-'),
            'Name        : ' . ($data['name'] ?: '-'),
            'Email       : ' . ($data['email'] ?: '-'),
            'Phone       : ' . ($data['phone'] ?: '-'),
            'Company     : ' . ($data['company'] ?: '-'),
            'Service     : ' . ($data['service'] ?: '-'),
            'Source      : ' . ($data['source'] ?: '-'),
            'Priority    : ' . ($data['priority'] ?: '-'),
            '',
            'Requirement',
            str_repeat('-', 48),
            $data['requirement'] ?: '-',
            '',
            str_repeat('-', 48),
            'ADYANTA Technologies Pvt. Ltd.',
            'Mansarover Complex, Kamothe, Sector-34, Navi Mumbai, Maharashtra, India',
            'Phone: +91 90047 63926',
            'Email: adyantatechnologiespvtltd@gmail.com',
            'Website: https://adyanta.shivshaktiequipments.com/',
        ];

        return implode(
            PHP_EOL,
            $lines
        );
    }

    /**
     * Reserved integration point for WhatsApp/webhook notifications.
     */
    protected function queueAdditionalNotifications(Lead $lead): void
    {
        /*
         * Example future integrations:
         *
         * - WhatsApp Business API
         * - Slack webhook
         * - CRM webhook
         * - queue/job dispatch
         *
         * Keep external integrations outside the core
         * lead-ingestion flow where possible.
         */

        Log::debug(
            'Additional lead notification channels pending configuration.',
            [
                'lead_id' => $lead->id,
            ]
        );
    }

    /**
     * Safely normalize model values.
     */
    protected function value(
        mixed $value,
        string $default = ''
    ): string {
        if (
            $value === null
            || is_array($value)
            || is_object($value)
        ) {
            return $default;
        }

        return trim(
            (string) $value
        );
    }
}