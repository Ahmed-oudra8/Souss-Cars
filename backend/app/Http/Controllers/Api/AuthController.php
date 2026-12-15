<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // Connexion unique Client / Administrateur
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $email = $request->email;

        $admin = Admin::where('email', $email)->first();
        $client = User::where('email', $email)->first();

        // Vérifier si le même email existe dans les deux tables
        if ($admin && $client) {
            throw ValidationException::withMessages([
                'email' => ['Email associé à plusieurs comptes. Contactez l’administrateur.'],
            ]);
        }

        // Vérifier Administrateur
        if ($admin && Hash::check($request->password, $admin->password)) {

            $token = $admin->createToken('auth-token')->plainTextToken;

            return response()->json([
                'message' => 'Connexion réussie',
                'role' => 'admin',
                'user' => $admin,
                'token' => $token,
            ]);
        }

        // Vérifier Client
        if ($client && Hash::check($request->password, $client->password)) {

            $token = $client->createToken('auth-token')->plainTextToken;

            return response()->json([
                'message' => 'Connexion réussie',
                'role' => 'client',
                'user' => $client,
                'token' => $token,
            ]);
        }

        // Identifiants incorrects
        throw ValidationException::withMessages([
            'email' => ['Email ou mot de passe incorrect.'],
        ]);
    }
}