<?php

namespace App\Services;

use App\Models\Lead;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class LeadNotificationService
{
    /**
     * Send an internal email notification for a newly created lead.
     *
     * Notification failures must not break lead creation.
     */
    public function sendAlert(Lead $lead): void
    {
        $data = [
            'name' => $this->value($lead->name ?? null, 'Website Visitor'),
            'email' => $this->value($lead->email ?? null),
            'phone' => $this->value(
                $lead->mobile ?? $lead->phone ?? null
            ),
            'company' => $this->value($lead->company ?? null),
            'service' => $this->value(
                $lead->service ?? null,
                'General Enquiry'
            ),
            'source' => $this->value(
                $lead->source ?? null,
                'Website'
            ),
            'priority' => $this->value(
                $lead->priority ?? null,
                'Normal'
            ),
            'requirement' => $this->value(
                $lead->requirement
                    ?? $lead->message
                    ?? $lead->description
                    ?? null,
                'No requirement details provided.'
            ),
        ];

        Log::info('New lead notification requested.', [
            'lead_id' => $lead->getKey(),
            'service' => $data['service'],
            'source' => $data['source'],
            'priority' => $data['priority'],
        ]);

        $recipient = trim((string) config(
            'services.leads.notification_email',
            config('mail.lead_notification_email', '')
        ));

        if (
            $recipient === ''
            || filter_var($recipient, FILTER_VALIDATE_EMAIL) === false
        ) {
            Log::warning(
                'Lead notification skipped: recipient email is missing or invalid.',
                ['lead_id' => $lead->getKey()]
            );

            return;
        }

        $subject = $this->buildSubject($data);

        $body = $this->buildNotificationBody($lead, $data);

        try {
            Mail::raw($body, function ($message) use (
                $recipient,
                $subject,
                $data
            ): void {
                $message
                    ->to($recipient)
                    ->subject($subject);

                /*
                 * Only use a validated lead email for Reply-To.
                 * Never use the visitor's address as the sender.
                 */
                if (
                    $data['email'] !== ''
                    && filter_var(
                        $data['email'],
                        FILTER_VALIDATE_EMAIL
                    ) !== false
                ) {
                    $message->replyTo(
                        $data['email'],
                        $data['name'] !== 'Website Visitor'
                            ? $data['name']
                            : null
                    );
                }
            });

            Log::info('Lead notification email sent.', [
                'lead_id' => $lead->getKey(),
                'recipient' => $recipient,
            ]);
        } catch (Throwable $exception) {
            /*
             * Do not log the full message body or lead contact details.
             * Lead creation should not fail due to mail delivery errors.
             */
            Log::error('Lead notification email failed.', [
                'lead_id' => $lead->getKey(),
                'recipient' => $recipient,
                'exception' => get_class($exception),
                'error' => $exception->getMessage(),
            ]);
        }
    }

    /**
     * Build a safe email subject.
     */
    protected function buildSubject(array $data): string
    {
        $priorityPrefix = strtolower($data['priority']) === 'high'
            ? '[HIGH PRIORITY] '
            : '';

        $service = $this->safeHeaderValue($data['service']);
        $name = $this->safeHeaderValue($data['name']);

        return $priorityPrefix
            . 'New ADYANTA Lead - '
            . ($service !== '' ? $service : 'General Enquiry')
            . ' - '
            . ($name !== '' ? $name : 'Website Visitor');
    }

    /**
     * Prevent CR/LF header injection in header values.
     */
    protected function safeHeaderValue(string $value): string
    {
        return trim(
            preg_replace('/[\r\n]+/', ' ', $value) ?? ''
        );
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
            'Lead ID     : ' . ($lead->getKey() ?? '-'),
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

        return implode(PHP_EOL, $lines);
    }

    /**
     * Safely normalize scalar model values.
     */
    protected function value(
        mixed $value,
        string $default = ''
    ): string {
        if (
            $value === null
            || is_array($value)
            || is_object($value)
            || is_resource($value)
        ) {
            return $default;
        }

        return trim((string) $value);
    }
}