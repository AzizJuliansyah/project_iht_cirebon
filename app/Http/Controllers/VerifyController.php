<?php

namespace App\Http\Controllers;

use App\Models\Letter;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VerifyController extends Controller
{
    public function verifyPage()
    {
        return Inertia::render('verify-page');
    }
    
    public function verify(Request $request)
    {
        $uuid = $request->query('uuid');
        if (!$uuid) {
            return back()->with('error', 'UUID harus diisi');
        }

        $letter = Letter::with('letter_type', 'user', 'university_official')
            ->where('uuid', $uuid)
            ->where('status', 'approved')
            ->first();

        if (!$uuid) {
            return back()->with('error', 'UUID tidak valid atau status surat belum disetujui');
        }

        return Inertia::render('verify', [
            'letter' => $letter
        ]);
    }
}