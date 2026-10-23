<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CorsMiddleware
{
    /**
     * Allowed frontend origins.
     * Update these URLs to match your actual frontend domains.
     */
    private array $allowedOrigins = [
        'https://adyanta.shivshaktiequipments.com',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        $origin = $request->headers->get('Origin');

        // Handle browser preflight requests.
        if ($request->isMethod('OPTIONS')) {
            $response = response('', 204);
        } else {
            $response = $next($request);
        }

        // Add CORS headers only for approved origins.
        if ($origin && in_array($origin, $this->allowedOrigins, true)) {
            $response->headers->set(
                'Access-Control-Allow-Origin',
                $origin
            );

            $response->headers->set(
                'Vary',
                'Origin',
                false
            );

            $response->headers->set(
                'Access-Control-Allow-Methods',
                'GET, POST, PUT, PATCH, DELETE, OPTIONS'
            );

            $response->headers->set(
                'Access-Control-Allow-Headers',
                'Content-Type, Authorization, X-Requested-With, Accept, Origin, X-CSRF-TOKEN, X-XSRF-TOKEN'
            );

            $response->headers->set(
                'Access-Control-Max-Age',
                '86400'
            );
        }

        return $response;
    }
}
