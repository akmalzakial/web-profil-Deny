<?php

declare(strict_types=1);

use App\Http\Controllers\Admin\AgendaController as AdminAgendaController;
use App\Http\Controllers\Admin\AspirationController as AdminAspirationController;
use App\Http\Controllers\Admin\BannerController as AdminBannerController;
use App\Http\Controllers\Admin\ContactController as AdminContactController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\DocumentController as AdminDocumentController;
use App\Http\Controllers\Admin\EducationController as AdminEducationController;
use App\Http\Controllers\Admin\GalleryController as AdminGalleryController;
use App\Http\Controllers\Admin\NewsController as AdminNewsController;
use App\Http\Controllers\Admin\OrganizationController as AdminOrganizationController;
use App\Http\Controllers\Admin\PoliticalCareerController as AdminPoliticalCareerController;
use App\Http\Controllers\Admin\ProfileController as AdminProfileController;
use App\Http\Controllers\Admin\ProgramController as AdminProgramController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Public\AgendaController;
use App\Http\Controllers\Public\AspirationController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\DocumentController;
use App\Http\Controllers\Public\GalleryController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\NewsController;
use App\Http\Controllers\Public\ProfileController;
use App\Http\Controllers\Public\ProgramController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/profil', [ProfileController::class, 'index'])->name('profile');
Route::get('/program', [ProgramController::class, 'index'])->name('programs.index');
Route::get('/program/{program}', [ProgramController::class, 'show'])->name('programs.show');
Route::get('/berita', [NewsController::class, 'index'])->name('news.index');
Route::get('/berita/{news:slug}', [NewsController::class, 'show'])->name('news.show');
Route::get('/galeri', [GalleryController::class, 'index'])->name('gallery.index');
Route::get('/agenda', [AgendaController::class, 'index'])->name('agenda.index');
Route::get('/dokumen', [DocumentController::class, 'index'])->name('documents.index');
Route::get('/dokumen/{document}/download', [DocumentController::class, 'download'])->name('documents.download');
Route::get('/aspirasi', [AspirationController::class, 'index'])->name('aspirations.index');
Route::post('/aspirasi', [AspirationController::class, 'store'])->name('aspirations.store');
Route::get('/kontak', [ContactController::class, 'index'])->name('contact.index');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return redirect()->route('admin.dashboard');
    })->name('dashboard');
});

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');

    // Profile Management
    Route::get('/profile', [AdminProfileController::class, 'index'])->name('profile.index');
    Route::post('/profile', [AdminProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile/photo', [AdminProfileController::class, 'deletePhoto'])->name('profile.delete-photo');

    // Education Management
    Route::resource('education', AdminEducationController::class)->except(['show', 'create', 'edit']);

    // Organization Management
    Route::resource('organization', AdminOrganizationController::class)->except(['show', 'create', 'edit']);

    // Political Career Management
    Route::resource('political-career', AdminPoliticalCareerController::class)->except(['show', 'create', 'edit']);

    // Banner Management
    Route::resource('banner', AdminBannerController::class)->except(['show', 'create', 'edit']);
    Route::patch('/banner/{banner}/toggle', [AdminBannerController::class, 'toggleActive'])->name('banner.toggle');

    // Program Management
    Route::resource('program', AdminProgramController::class)->except(['show']);

    // News Management
    Route::resource('news', AdminNewsController::class);
    Route::patch('/news/{news}/toggle-status', [AdminNewsController::class, 'toggleStatus'])->name('news.toggle-status');

    // Gallery Management
    Route::resource('gallery', AdminGalleryController::class)->except(['show', 'create', 'edit']);

    // Agenda Management
    Route::resource('agenda', AdminAgendaController::class)->except(['show']);

    // Document Management
    Route::resource('document', AdminDocumentController::class)->except(['show', 'create', 'edit']);

    // Aspiration Management
    Route::get('/aspiration', [AdminAspirationController::class, 'index'])->name('aspiration.index');
    Route::get('/aspiration/{aspiration}', [AdminAspirationController::class, 'show'])->name('aspiration.show');
    Route::patch('/aspiration/{aspiration}/status', [AdminAspirationController::class, 'updateStatus'])->name('aspiration.update-status');
    Route::delete('/aspiration/{aspiration}', [AdminAspirationController::class, 'destroy'])->name('aspiration.destroy');

    // Contact Management
    Route::get('/contact', [AdminContactController::class, 'index'])->name('contact.index');
    Route::put('/contact', [AdminContactController::class, 'update'])->name('contact.update');

    // Settings
    Route::get('/settings', [AdminSettingController::class, 'index'])->name('settings.index');
    Route::put('/settings', [AdminSettingController::class, 'update'])->name('settings.update');
});

require __DIR__.'/settings.php';
