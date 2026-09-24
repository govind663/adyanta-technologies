<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\LeadController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SolutionController;
use App\Http\Controllers\Api\IndustryController;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\GalleryController;
use App\Http\Controllers\Api\TestimonialController;
use App\Http\Controllers\Api\FaqController;
use App\Http\Controllers\Api\LocationController;
use App\Http\Controllers\Api\ChatbotController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\AnalyticsController;

/*
|--------------------------------------------------------------------------
| Public Catalog & Inquiry Routes
|--------------------------------------------------------------------------
*/
Route::prefix("v1")->group(function () {
    // Auth
    Route::post("auth/login", [AuthController::class, "login"]);

    // Services
    Route::get("services", [ServiceController::class, "index"]);
    Route::get("services/{slug}", [ServiceController::class, "show"]);

    // Solutions
    Route::get("solutions", [SolutionController::class, "index"]);
    Route::get("solutions/{slug}", [SolutionController::class, "show"]);

    // Industries
    Route::get("industries", [IndustryController::class, "index"]);
    Route::get("industries/{slug}", [IndustryController::class, "show"]);

    // Verified Portfolio
    Route::get("portfolio", [PortfolioController::class, "index"]);
    Route::get("portfolio/{slug}", [PortfolioController::class, "show"]);

    // Insights & Articles
    Route::get("articles", [BlogController::class, "index"]);
    Route::get("articles/{slug}", [BlogController::class, "show"]);

    // Media Gallery
    Route::get("gallery", [GalleryController::class, "index"]);

    // Testimonials / Verified Reviews
    Route::get("testimonials", [TestimonialController::class, "index"]);

    // Knowledge Base / FAQs
    Route::get("faqs", [FaqController::class, "index"]);

    // Locations
    Route::get("locations", [LocationController::class, "index"]);

    // Settings / General Info
    Route::get("settings", [SettingController::class, "index"]);

    // Ingestion Endpoints (Forms)
    Route::post("leads", [LeadController::class, "store"]);
    Route::post("quote", [LeadController::class, "store"]);
    Route::post("contact", [LeadController::class, "store"]);

    // Grounded AI Chatbot
    Route::post("chatbot/message", [ChatbotController::class, "message"]);
    Route::post("chatbot/lead", [ChatbotController::class, "captureLead"]);

    /*
    |--------------------------------------------------------------------------
    | Protected Admin & CRM Endpoints
    |--------------------------------------------------------------------------
    */
    Route::middleware(["auth:sanctum"])->group(function () {
        Route::post("auth/logout", [AuthController::class, "logout"]);
        Route::get("auth/me", [AuthController::class, "me"]);

        // CRM Leads Management
        Route::apiResource("admin/leads", LeadController::class)->except(["store"]);

        // CMS Management
        Route::post("admin/services", [ServiceController::class, "store"]);
        Route::put("admin/services/{service}", [ServiceController::class, "update"]);
        Route::delete("admin/services/{service}", [ServiceController::class, "destroy"]);

        Route::post("admin/solutions", [SolutionController::class, "store"]);
        Route::put("admin/solutions/{solution}", [SolutionController::class, "update"]);
        Route::delete("admin/solutions/{solution}", [SolutionController::class, "destroy"]);

        Route::post("admin/industries", [IndustryController::class, "store"]);
        Route::put("admin/industries/{industry}", [IndustryController::class, "update"]);
        Route::delete("admin/industries/{industry}", [IndustryController::class, "destroy"]);

        Route::post("admin/portfolio", [PortfolioController::class, "store"]);
        Route::put("admin/portfolio/{portfolio}", [PortfolioController::class, "update"]);
        Route::delete("admin/portfolio/{portfolio}", [PortfolioController::class, "destroy"]);

        Route::post("admin/articles", [BlogController::class, "store"]);
        Route::put("admin/articles/{article}", [BlogController::class, "update"]);
        Route::delete("admin/articles/{article}", [BlogController::class, "destroy"]);

        Route::post("admin/gallery", [GalleryController::class, "store"]);
        Route::delete("admin/gallery/{galleryItem}", [GalleryController::class, "destroy"]);

        Route::post("admin/testimonials", [TestimonialController::class, "store"]);
        Route::delete("admin/testimonials/{testimonial}", [TestimonialController::class, "destroy"]);

        Route::post("admin/faqs", [FaqController::class, "store"]);
        Route::delete("admin/faqs/{faq}", [FaqController::class, "destroy"]);

        Route::post("admin/locations", [LocationController::class, "store"]);
        Route::post("admin/settings", [SettingController::class, "update"]);

        // Analytics
        Route::get("admin/analytics/stats", [AnalyticsController::class, "stats"]);
    });
});
