<?php

namespace App\Http\Middleware;

use Closure;
// use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
// use Throwable;

class AdminAuthenticate
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        // 1. Ensure the user is authenticated.
        $user = $request->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Authentication required. Please log in.',
            ], 401);
        }

        // 2. Ensure the authenticated user has administrator access.
        if (!method_exists($user, 'isAdmin') || !$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'You are not authorized to access this administrative endpoint.',
            ], 403);
        }

        // 3. Continue to the requested controller.
        return $next($request);
    }
}