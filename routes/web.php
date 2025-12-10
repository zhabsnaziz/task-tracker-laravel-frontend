<?php

use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('home');
// })->name('home');

// Route::get('/projects', function () {
//     return view('projects.index');
// })->name('projects.index');

// Route::get('/tasks', function () {
//     return view('tasks.index');
// })->name('tasks.index');

// Route::get('/analytics', function () {
//     return view('analytics.index');
// })->name('analytics.index');

Route::view('/', 'home');
Route::view('/dashboard', 'dashboard');
Route::view('/projects', 'projects');
Route::view('/tasks', 'tasks');