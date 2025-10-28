<?php

namespace App\Http\Controllers;

use App\Models\Letter;
use App\Models\LetterType;
use App\Models\UniversityOfficial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Support\Str;

class LetterController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $status = $request->query('status', 'pending');
        $letters = Letter::with('letter_type')
            ->where('user_id', Auth::id())
            ->where('status', $status)
            ->get();

        return Inertia::render('user/letter/index', [
            'letters' => $letters,
            'status' => $status,
        ]);
    }
    
    public function adminIndex(Request $request)
    {
        $status = $request->query('status', 'pending');
        $letters = Letter::with('letter_type')
            ->where('status', $status)
            ->get();

        return Inertia::render('admin/letter/index', [
            'letters' => $letters,
            'status' => $status,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $letterTypes = LetterType::all();

        return Inertia::render('user/letter/create', [
            'letterTypes' => $letterTypes,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'subject' => ['required', 'min:2', 'max:100'],
            'description' => ['required', 'min:2'],
            'letter_type_id' => ['required', 'exists:letter_types,id'],
            'file_pdf' => ['required', 'file', 'mimes:pdf', 'max:2048'],
        ]);

        $data = [
            'subject' => $request->input('subject'),
            'description' => $request->input('description'),
            'letter_type_id' => $request->input('letter_type_id'),
            'user_id' => Auth::id(),
            'uuid' => (string) Str::uuid(),
        ];

        if ($request->hasFile('file_pdf')) {
            $file_pdf = $request->file('file_pdf');

            $fileName = time().'.'.$file_pdf->getClientOriginalExtension();
            $path = $file_pdf->storeAs('letters/', $fileName, 'public');
            $data['file_pdf'] = $fileName;
        }

        Letter::create($data);

        return redirect()->route('user.letter.index')->with('success', 'Berhasil mengajukan surat');
    }

    /**
     * Display the specified resource.
     */
    public function show(Letter $letter)
    {
        $letter->load('letter_type', 'university_official');

        return Inertia::render('user/letter/show', [
            'letter' => $letter,
        ]);
    }

    public function adminShow(Letter $letter)
    {
        $letter->load('letter_type', 'user', 'university_official');
        $universityOfficials = UniversityOfficial::all();

        return Inertia::render('admin/letter/show', [
            'letter' => $letter,
            'universityOfficials' => $universityOfficials,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Letter $letter)
    {
        $letter->load('letter_type');
        $letterTypes = LetterType::all();

        return Inertia::render('user/letter/edit', [
            'letter' => $letter,
            'letterTypes' => $letterTypes,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Letter $letter)
    {
        if (!$letter) {
            return redirect()->route('user.letter.index')->with('error', 'Gagal, ID tidak ditemukan');
        }

        if ($letter->status == 'approved') {
            return redirect()->route('user.letter.index')->with('error', 'Gagal, Tidak bisa mengubah surat yang sudah disetujui');
        }

        $request->validate([
            'subject' => ['required', 'min:2', 'max:100'],
            'description' => ['required', 'min:2'],
            'letter_type_id' => ['required', 'exists:letter_types,id'],
            'file_pdf' => ['nullable', 'file', 'mimes:pdf', 'max:2048'],
        ]);

        $data = [
            'subject' => $request->input('subject'),
            'description' => $request->input('description'),
            'letter_type_id' => $request->input('letter_type_id'),
            'status' => 'pending',
        ];

        if ($request->hasFile('file_pdf')) {
            $file_pdf = $request->file('file_pdf');

            if ($letter->file_pdf && Storage::disk('public')->exists('letters/'.$letter->file_pdf)) {
                Storage::disk('public')->delete('letters/'.$letter->file_pdf);
            }

            $fileName = time().'.'.$file_pdf->getClientOriginalExtension();
            $path = $file_pdf->storeAs('letters/', $fileName, 'public');
            $data['file_pdf'] = $fileName;
        }

        $letter->update($data);

        return redirect()->route('user.letter.index')->with('success', 'Berhasil mengubah data surat');
    }

    public function adminApprove(Request $request, Letter $letter)
    {
        if (!$letter) {
            return redirect()->route('user.letter.index')->with('error', 'Gagal, ID tidak ditemukan');
        }
        
        $request->validate([
            'university_official_id' => ['required', 'exists:university_officials,id'],
        ]);

        $data = [
            'university_official_id' => $request->input('university_official_id'),
            'status' => 'approved',
            'approved_at' => now(),
        ];

        $letter->update($data);

        return redirect()->route('admin.letter.index')->with('success', 'Berhasil menyetujui surat');
    }

    public function adminReject(Letter $letter)
    {
        if (!$letter) {
            return redirect()->route('user.letter.index')->with('error', 'Gagal, ID tidak ditemukan');
        }

        $data = [
            'university_official_id' => null,
            'status' => 'rejected',
            'approved_at' => null,
        ];

        $letter->update($data);

        return redirect()->route('admin.letter.index')->with('success', 'Berhasil menolak surat');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Letter $letter)
    {
        if (! $letter) {
            return redirect()->route('user.letter.index')->with('error', 'Gagal, ID tidak ditemukan');
        }

        if ($letter->file_pdf && Storage::disk('public')->exists('letters/'.$letter->file_pdf)) {
            Storage::disk('public')->delete('letters/'.$letter->file_pdf);
        }

        $letter->delete();

        return redirect()->route('user.letter.index')->with('success', 'Berhasil menghapus data surat');
    }
}