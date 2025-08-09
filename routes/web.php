<?php

use App\Http\Controllers\FormularioController;
use Illuminate\Support\Facades\Route;

Route::get('/', [FormularioController::class, 'index']);
Route::post('/', [FormularioController::class, 'store'])->name('formulario.store');