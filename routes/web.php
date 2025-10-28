<?php

use App\Http\Controllers\LetterController;
use App\Http\Controllers\LetterTypeController;
use App\Http\Controllers\UniversityOfficialController;
use App\Http\Controllers\VerifyController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::middleware(['auth', 'verified', 'admin'])->prefix('/admin')->name('admin.')->group(function () {
    
    Route::prefix('/university-official')->name('university-official.')->group(function () {
        Route::get('/', [UniversityOfficialController::class, 'index'])->name('index');
        Route::post('/store', [UniversityOfficialController::class, 'store'])->name('store');
        Route::put('/update/{id}', [UniversityOfficialController::class, 'update'])->name('update');
        Route::delete('/destroy/{id}', [UniversityOfficialController::class, 'destroy'])->name('destroy');
    });
    
    Route::prefix('/letter-type')->name('letter-type.')->group(function () {
        Route::get('/', [LetterTypeController::class, 'index'])->name('index');
        Route::post('/store', [LetterTypeController::class, 'store'])->name('store');
        Route::put('/update/{id}', [LetterTypeController::class, 'update'])->name('update');
        Route::delete('/destroy/{id}', [LetterTypeController::class, 'destroy'])->name('destroy');
    });
    
    Route::prefix('/letter')->name('letter.')->group(function () {
        Route::get('/', [LetterController::class, 'adminIndex'])->name('index');
        Route::get('/show/{letter}', [LetterController::class, 'adminShow'])->name('show');
        Route::put('/approve/{letter}', [LetterController::class, 'adminApprove'])->name('approve');
        Route::get('/reject/{letter}', [LetterController::class, 'adminReject'])->name('reject');
    });

});

Route::middleware(['auth', 'verified'])->prefix('/user')->name('user.')->group(function () {
    
    Route::resource('/letter', LetterController::class)->names('letter');
    
});


Route::get('/verify-page', [VerifyController::class, 'verifyPage'])->name('verify-page');
Route::get('/verify', [VerifyController::class, 'verify'])->name('verify');

require __DIR__.'/settings.php';