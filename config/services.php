<?php

return [
    "ai" => [
        "api_key" => env("AI_API_KEY"),
        "model" => env("AI_MODEL", "gemini-2.5-flash"),
        "base_url" => env("AI_BASE_URL"),
    ],
    "google_maps" => [
        "api_key" => env("GOOGLE_MAPS_API_KEY"),
    ],
    "whatsapp" => [
        "phone" => env("WHATSAPP_PHONE", "+919004763926"),
    ],
];
