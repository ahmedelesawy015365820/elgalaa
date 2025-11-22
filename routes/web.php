<?php

use Illuminate\Support\Facades\Route;

//Route::domain(env('DOMAIN'))->group(function () {
//
//
//    Route::get('/', function () {
//        return view('welcome');
//    });
//
//    Route::get('{any}', function ($any) {
//        return view('welcome');
//    })->where('any', '^(?!api\/).*$');
//
//});


Route::domain(env('SUB_DOMAIN'))->group(function () {


    Route::get('/', function () {
        return view('welcome');
    });

    Route::get('{any}', function ($any) {
        return view('welcome');
    })->where('any', '^(?!api\/).*$');

});