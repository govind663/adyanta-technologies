<?php

return [
    "name" => env("APP_NAME", "ADYANTA Technologies"),
    "env" => env("APP_ENV", "production"),
    "debug" => (bool) env("APP_DEBUG", false),
    "url" => env("APP_URL", "https://adyanta.shivshaktiequipments.com"),
    "timezone" => "Asia/Kolkata",
    "locale" => "en",
    "fallback_locale" => "en",
    "cipher" => "AES-256-CBC",
    "key" => env("APP_KEY"),
];
