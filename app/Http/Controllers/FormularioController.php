<?php

namespace App\Http\Controllers;

use App\Models\Formulario;
use Illuminate\Http\Request;

class FormularioController extends Controller
{
    public function index()
    {
        return view('formulario');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|max:255',
            'email' => 'required|email|max:255',
            'mensaje' => 'required',
        ]);

        Formulario::create($validated);

        return redirect('/')->with('success', 'Formulario enviado correctamente!');
    }
}