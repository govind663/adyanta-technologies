<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SettingController extends Controller
{
    /**
     * Public API: Return settings as key-value pairs.
     */
    public function index(): JsonResponse
    {
        // Never expose private credentials or secrets through public settings.
        $hiddenKeys = [
            'app_key',
            'api_key',
            'secret',
            'client_secret',
            'access_token',
            'refresh_token',
            'password',
            'smtp_password',
            'mail_password',
            'private_key',
        ];

        $settings = Setting::query()
            ->whereNotIn('key', $hiddenKeys)
            ->orderBy('key')
            ->get(['key', 'value'])
            ->pluck('value', 'key');

        return response()->json([
            'success' => true,
            'data' => $settings,
        ]);
    }

    /**
     * Admin API: Update multiple settings.
     *
     * Expected JSON:
     * {
     *   "settings": {
     *     "site_name": "Adyanta Technologies",
     *     "contact_email": "info@example.com"
     *   }
     * }
     */
    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'settings' => [
                'required',
                'array',
                'min:1',
                'max:100',
            ],
            'settings.*' => [
                'nullable',
                'string',
                'max:10000',
            ],
        ]);

        $settings = $validated['settings'];

        // Only allow expected, non-sensitive setting keys.
        // Add your actual setting keys to this list as needed.
        $allowedKeys = [
            'site_name',
            'site_url',
            'site_description',
            'site_tagline',
            'contact_email',
            'contact_phone',
            'contact_address',
            'business_hours',
            'facebook_url',
            'instagram_url',
            'linkedin_url',
            'youtube_url',
            'twitter_url',
            'meta_title',
            'meta_description',
            'meta_keywords',
            'logo_url',
            'favicon_url',
        ];

        $invalidKeys = array_diff(array_keys($settings), $allowedKeys);

        if (!empty($invalidKeys)) {
            throw ValidationException::withMessages([
                'settings' => [
                    'Unsupported setting keys: ' . implode(', ', $invalidKeys),
                ],
            ]);
        }

        DB::transaction(function () use ($settings) {
            foreach ($settings as $key => $value) {
                Setting::updateOrCreate(
                    ['key' => $key],
                    ['value' => $value]
                );
            }
        });

        return response()->json([
            'success' => true,
            'message' => 'Settings saved successfully.',
            'data' => $settings,
        ]);
    }
}
