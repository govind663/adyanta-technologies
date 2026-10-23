
<?php

return [

    /*
    |--------------------------------------------------------------------------
    | AI Services — Google Gemini
    |--------------------------------------------------------------------------
    */

    'ai' => [
        'api_key' => env('AI_API_KEY'),

        'model' => env('AI_MODEL', 'gemini-2.5-flash'),

        'base_url' => env(
            'AI_BASE_URL',
            'https://generativelanguage.googleapis.com'
        ),

        'timeout' => (int) env('AI_TIMEOUT', 30),

        'connect_timeout' => (int) env('AI_CONNECT_TIMEOUT', 10),
    ],

    /*
    |--------------------------------------------------------------------------
    | Google Maps
    |--------------------------------------------------------------------------
    */

    'google_maps' => [
        'api_key' => env('GOOGLE_MAPS_API_KEY'),

        'default_latitude' => env('GOOGLE_MAPS_LATITUDE'),

        'default_longitude' => env('GOOGLE_MAPS_LONGITUDE'),

        'default_zoom' => (int) env('GOOGLE_MAPS_DEFAULT_ZOOM', 12),
    ],

    /*
    |--------------------------------------------------------------------------
    | WhatsApp
    |--------------------------------------------------------------------------
    */

    'whatsapp' => [
        'phone' => env('WHATSAPP_PHONE', '+919004763926'),

        'url' => env('WHATSAPP_URL'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Lead Notifications
    |--------------------------------------------------------------------------
    */

    'leads' => [
        'notification_email' => env(
            'LEAD_NOTIFICATION_EMAIL',
            'adyantatechnologiespvtltd@gmail.com'
        ),

        'notification_name' => env(
            'LEAD_NOTIFICATION_NAME',
            'ADYANTA Technologies'
        ),

        'send_notifications' => (bool) env(
            'LEAD_NOTIFICATIONS_ENABLED',
            true
        ),
    ],

    /*
    |--------------------------------------------------------------------------
    | Third-Party Mail Services
    |--------------------------------------------------------------------------
    */

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'resend' => [
        'key' => env('RESEND_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'ap-south-1'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Slack Notifications
    |--------------------------------------------------------------------------
    */

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

];