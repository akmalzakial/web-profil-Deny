<?php

declare(strict_types=1);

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
        Schema::create('aspirations', function (Blueprint $blueprint) {
            $blueprint->id();
            $blueprint->string('name');
            $blueprint->string('email');
            $blueprint->string('phone')->nullable();
            $blueprint->string('title');
            $blueprint->text('message');
            $blueprint->string('status')->default('new');
            $blueprint->text('admin_notes')->nullable();
            $blueprint->timestamp('read_at')->nullable();
            $blueprint->timestamps();
            $blueprint->softDeletes();

            $blueprint->index('status');
            $blueprint->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('aspirations');
    }
};
