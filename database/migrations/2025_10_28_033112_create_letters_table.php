<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('letters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('subject');
            $table->text('description');
            $table->foreignId('letter_type_id')->constrained('letter_types')->onDelete('restrict');
            $table->string('file_pdf');

            $table->uuid('uuid')->unique();
            $table->enum('status', ['pending', 'approved', 'rejected']);
            $table->foreignId('university_official_id')->nullable()->constrained('university_officials')->onDelete('restrict');
            $table->timestamp('approved_at')->nullable();
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('letters');
    }
};