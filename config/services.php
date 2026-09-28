<?php

return [

    /*
    |--------------------------------------------------------------------------
    | AI
    |--------------------------------------------------------------------------
    |
    | Configuration for the AI-powered services used by the application.
    |
    */

    'ai' => [
        'api_key' => env('AI_API_KEY'),

        'model' => env(
            'AI_MODEL',
            'gemini-2.5-flash'
        ),

        'base_url' => env(
            'AI_BASE_URL'
        ),
    ],

    /*
    |--------------------------------------------------------------------------
    | Google Maps
    |--------------------------------------------------------------------------
    |
    | Google Maps / Places / Maps Embed configuration.
    |
    */

    'google_maps' => [
        'api_key' => env(
            'GOOGLE_MAPS_API_KEY'
        ),
    ],

    /*
    |--------------------------------------------------------------------------
    | WhatsApp
    |--------------------------------------------------------------------------
    |
    | Primary WhatsApp contact number used by the application.
    |
    */

    'whatsapp' => [
        'phone' => env(
            'WHATSAPP_PHONE',
            '+919004763926'
        ),
    ],

    /*
    |--------------------------------------------------------------------------
    | Lead Notifications
    |--------------------------------------------------------------------------
    |
    | Internal notification recipient for website, chatbot and
    | other lead sources.
    |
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
    ],

];