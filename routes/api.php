<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\Dashboard\AdminController;
use App\Http\Controllers\Dashboard\RoleController;
use App\Http\Middleware\ChangeLang;
use Illuminate\Support\Facades\Route;


Route::group(['middleware' => [ChangeLang::class]], function () {

    // start Dashboard auth
    Route::group(['prefix' => 'auth'], function () {

        Route::post('login',[AuthController::class, 'login']);

        Route::post('checkToken', [AuthController::class,'authorizeUser'])->middleware('auth:user_api');

    });


    Route::group(['prefix' => 'dashboard'], function () {

        Route::group(['middleware' => 'auth:user_api'], function () {

            Route::resource('roles', RoleController::class);

            Route::resource('admins', AdminController::class);
            Route::get('all_roles', [AdminController::class,'all_roles']);

        });

    });

});