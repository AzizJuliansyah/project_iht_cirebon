<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UniversityOfficial extends Model
{
    protected $table = 'university_officials';
    protected $fillable = [
        'name',
        'position',
        'faculty',
    ];
}