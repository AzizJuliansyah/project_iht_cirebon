<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Letter extends Model
{
    protected $table = 'letters';
    protected $guarded = [];

    public function letter_type() {
        return $this->belongsTo(LetterType::class, 'letter_type_id', 'id');
    }

    public function university_official() {
        return $this->belongsTo(UniversityOfficial::class, 'university_official_id', 'id');
    } 

    public function user() {
        return $this->belongsTo(User::class, 'user_id', 'id');
    } 
}