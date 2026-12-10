<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * An event number is unique within its round, not within the gala.
 *
 * Entering the national programmes from the handbook showed the original
 * constraint to be wrong: a championship numbers the heat and its final
 * alike, so event 201 is swum twice — once in the morning session and again
 * in the afternoon — and the pair could not both be recorded.
 *
 * The wider index is added before the narrower one is dropped. MySQL holds
 * the foreign key on gala_id against whichever index starts with that
 * column, and refuses to drop the last one left; Postgres indexes the key
 * separately and does not care. Adding first leaves MySQL somewhere to move
 * the key to.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('gala_events', function (Blueprint $table): void {
            $table->unique(['gala_id', 'event_number', 'round']);
            $table->dropUnique(['gala_id', 'event_number']);
        });
    }

    public function down(): void
    {
        Schema::table('gala_events', function (Blueprint $table): void {
            $table->unique(['gala_id', 'event_number']);
            $table->dropUnique(['gala_id', 'event_number', 'round']);
        });
    }
};
