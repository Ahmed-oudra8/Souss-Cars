<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // user_id existe déjà, aucune modification nécessaire
    }

    public function down(): void
    {
        // Rien à annuler
    }
};