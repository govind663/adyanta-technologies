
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

use App\Http\Controllers\Api\AnalyticsTrackingController;
use App\Http\Controllers\Api\Admin\AnalyticsDashboardController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Laravel automatically adds the /api prefix.
| API version: /api/v1
|
*/

Route::prefix('v1')
    ->as('api.v1.')
    ->group(function (): void {

        /*
        |--------------------------------------------------------------------------
        | Authentication
        |--------------------------------------------------------------------------
        */

        Route::prefix('auth')
            ->as('auth.')
            ->controller(AuthController::class)
            ->group(function (): void {

                Route::post('/login', 'login')
                    ->middleware('throttle:login')
                    ->name('login');

                Route::middleware('auth:sanctum')->group(function (): void {

                    Route::post('/logout', 'logout')
                        ->name('logout');

                    Route::get('/me', 'me')
                        ->name('me');
                });
            });

        /*
        |--------------------------------------------------------------------------
        | Public Visitor Analytics Tracking
        |--------------------------------------------------------------------------
        */

        Route::prefix('analytics')
            ->as('analytics.')
            ->controller(AnalyticsTrackingController::class)
            ->middleware('throttle:60,1')
            ->group(function (): void {

                Route::post('/session', 'session')
                    ->name('session');

                Route::post('/page-view', 'pageView')
                    ->name('page-view');

                Route::post('/event', 'event')
                    ->name('event');

                Route::post('/heartbeat', 'heartbeat')
                    ->name('heartbeat');
            });

        /*
        |--------------------------------------------------------------------------
        | Public Content APIs
        |--------------------------------------------------------------------------
        */

        // Services
        Route::get('/services', [ServiceController::class, 'index'])
            ->name('services.index');

        Route::get('/services/{slug}', [ServiceController::class, 'show'])
            ->name('services.show');

        // Solutions
        Route::get('/solutions', [SolutionController::class, 'index'])
            ->name('solutions.index');

        Route::get('/solutions/{slug}', [SolutionController::class, 'show'])
            ->name('solutions.show');

        // Industries
        Route::get('/industries', [IndustryController::class, 'index'])
            ->name('industries.index');

        Route::get('/industries/{slug}', [IndustryController::class, 'show'])
            ->name('industries.show');

        // Portfolio
        Route::get('/portfolio', [PortfolioController::class, 'index'])
            ->name('portfolio.index');

        Route::get('/portfolio/{slug}', [PortfolioController::class, 'show'])
            ->name('portfolio.show');

        // Articles
        Route::get('/articles', [BlogController::class, 'index'])
            ->name('articles.index');

        Route::get('/articles/{slug}', [BlogController::class, 'show'])
            ->name('articles.show');

        // Gallery
        Route::get('/gallery', [GalleryController::class, 'index'])
            ->name('gallery.index');

        // Testimonials
        Route::get('/testimonials', [TestimonialController::class, 'index'])
            ->name('testimonials.index');

        // FAQs
        Route::get('/faqs', [FaqController::class, 'index'])
            ->name('faqs.index');

        // Locations
        Route::get('/locations', [LocationController::class, 'index'])
            ->name('locations.index');

        // Settings
        Route::get('/settings', [SettingController::class, 'index'])
            ->name('settings.index');

        /*
        |--------------------------------------------------------------------------
        | Public Lead Capture APIs
        |--------------------------------------------------------------------------
        |
        | Used by:
        | - Website Contact Form
        | - Project Inquiry Form
        | - Quote Request Form
        |
        | All endpoints use LeadController@store.
        |
        */

        Route::post('/leads', [LeadController::class, 'store'])
            ->middleware('throttle:10,1')
            ->name('leads.store');

        Route::post('/contact', [LeadController::class, 'store'])
            ->middleware('throttle:10,1')
            ->name('contact.store');

        Route::post('/quote', [LeadController::class, 'store'])
            ->middleware('throttle:10,1')
            ->name('quote.store');

        /*
        |--------------------------------------------------------------------------
        | Chatbot APIs
        |--------------------------------------------------------------------------
        */

        Route::prefix('chatbot')
            ->as('chatbot.')
            ->controller(ChatbotController::class)
            ->group(function (): void {

                Route::post('/message', 'message')
                    ->middleware('throttle:30,1')
                    ->name('message');

                Route::post('/lead', 'captureLead')
                    ->middleware('throttle:10,1')
                    ->name('lead');
            });

        /*
        |--------------------------------------------------------------------------
        | Protected Admin APIs
        |--------------------------------------------------------------------------
        |
        | All routes below require Sanctum authentication.
        | Add admin role/permission middleware if required by your
        | application's authorization system.
        |
        */

        Route::prefix('admin')
            ->as('admin.')
            ->middleware('auth:sanctum')
            ->group(function (): void {

                /*
                |--------------------------------------------------------------------------
                | Main Admin Analytics
                |--------------------------------------------------------------------------
                */

                Route::get('/analytics/stats', [
                    AnalyticsController::class,
                    'stats',
                ])->name('analytics.stats');

                /*
                |--------------------------------------------------------------------------
                | Visitor Analytics Dashboard
                |--------------------------------------------------------------------------
                */

                Route::prefix('visitor-analytics')
                    ->as('visitor-analytics.')
                    ->controller(AnalyticsDashboardController::class)
                    ->group(function (): void {

                        Route::get('/stats', 'stats')
                            ->name('stats');

                        Route::get('/sessions', 'sessions')
                            ->name('sessions');

                        Route::get('/events', 'events')
                            ->name('events');

                        Route::get('/pages', 'pages')
                            ->name('pages');
                    });

                /*
                |--------------------------------------------------------------------------
                | CRM Leads
                |--------------------------------------------------------------------------
                |
                | GET    /api/v1/admin/leads
                | POST   /api/v1/admin/leads
                | GET    /api/v1/admin/leads/{lead}
                | PUT    /api/v1/admin/leads/{lead}
                | PATCH  /api/v1/admin/leads/{lead}
                | DELETE /api/v1/admin/leads/{lead}
                |
                | Note: Public POST /leads remains separate.
                |
                */

                Route::apiResource('leads', LeadController::class)
                    ->except(['store'])
                    ->names('leads');

                /*
                |--------------------------------------------------------------------------
                | Services Management
                |--------------------------------------------------------------------------
                */

                Route::post('/services', [ServiceController::class, 'store'])
                    ->name('services.store');

                Route::match(['put', 'patch'], '/services/{service}', [
                    ServiceController::class,
                    'update',
                ])->name('services.update');

                Route::delete('/services/{service}', [
                    ServiceController::class,
                    'destroy',
                ])->name('services.destroy');

                /*
                |--------------------------------------------------------------------------
                | Solutions Management
                |--------------------------------------------------------------------------
                */

                Route::post('/solutions', [SolutionController::class, 'store'])
                    ->name('solutions.store');

                Route::match(['put', 'patch'], '/solutions/{solution}', [
                    SolutionController::class,
                    'update',
                ])->name('solutions.update');

                Route::delete('/solutions/{solution}', [
                    SolutionController::class,
                    'destroy',
                ])->name('solutions.destroy');

                /*
                |--------------------------------------------------------------------------
                | Industries Management
                |--------------------------------------------------------------------------
                */

                Route::post('/industries', [IndustryController::class, 'store'])
                    ->name('industries.store');

                Route::match(['put', 'patch'], '/industries/{industry}', [
                    IndustryController::class,
                    'update',
                ])->name('industries.update');

                Route::delete('/industries/{industry}', [
                    IndustryController::class,
                    'destroy',
                ])->name('industries.destroy');

                /*
                |--------------------------------------------------------------------------
                | Portfolio Management
                |--------------------------------------------------------------------------
                */

                Route::post('/portfolio', [PortfolioController::class, 'store'])
                    ->name('portfolio.store');

                Route::match(['put', 'patch'], '/portfolio/{portfolio}', [
                    PortfolioController::class,
                    'update',
                ])->name('portfolio.update');

                Route::delete('/portfolio/{portfolio}', [
                    PortfolioController::class,
                    'destroy',
                ])->name('portfolio.destroy');

                /*
                |--------------------------------------------------------------------------
                | Articles Management
                |--------------------------------------------------------------------------
                */

                Route::post('/articles', [BlogController::class, 'store'])
                    ->name('articles.store');

                Route::match(['put', 'patch'], '/articles/{article}', [
                    BlogController::class,
                    'update',
                ])->name('articles.update');

                Route::delete('/articles/{article}', [
                    BlogController::class,
                    'destroy',
                ])->name('articles.destroy');

                /*
                |--------------------------------------------------------------------------
                | Gallery Management
                |--------------------------------------------------------------------------
                */

                Route::post('/gallery', [GalleryController::class, 'store'])
                    ->name('gallery.store');

                Route::delete('/gallery/{galleryItem}', [
                    GalleryController::class,
                    'destroy',
                ])->name('gallery.destroy');

                /*
                |--------------------------------------------------------------------------
                | Testimonials Management
                |--------------------------------------------------------------------------
                */

                Route::post('/testimonials', [
                    TestimonialController::class,
                    'store',
                ])->name('testimonials.store');

                Route::delete('/testimonials/{testimonial}', [
                    TestimonialController::class,
                    'destroy',
                ])->name('testimonials.destroy');

                /*
                |--------------------------------------------------------------------------
                | FAQs Management
                |--------------------------------------------------------------------------
                */

                Route::post('/faqs', [FaqController::class, 'store'])
                    ->name('faqs.store');

                Route::delete('/faqs/{faq}', [
                    FaqController::class,
                    'destroy',
                ])->name('faqs.destroy');

                /*
                |--------------------------------------------------------------------------
                | Locations Management
                |--------------------------------------------------------------------------
                */

                Route::post('/locations', [
                    LocationController::class,
                    'store',
                ])->name('locations.store');

                /*
                |--------------------------------------------------------------------------
                | Settings Management
                |--------------------------------------------------------------------------
                */

                Route::post('/settings', [
                    SettingController::class,
                    'update',
                ])->name('settings.update');
            });
    });
