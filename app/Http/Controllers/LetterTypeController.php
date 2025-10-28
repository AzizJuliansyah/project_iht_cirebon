<?php

namespace App\Http\Controllers;

use App\Models\LetterType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LetterTypeController extends Controller
{
    public function index()
    {
        $letterTypes = LetterType::all();

        return Inertia::render('admin/letter-type/index', [
            'letterTypes' => $letterTypes,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'type' => ['required', 'min:2', 'max:100'],
        ], [
            'type.required' => 'Nama harus diisi',
            'type.min' => 'Minimal nama adalah 2 karakter',
            'type.max' => 'Maximal nama adalah 100 karakter',
        ]);
        
        $data = [
            'type' => $request->input('type'),
        ];

        LetterType::create($data);

        return back()->with('success', 'Berhasil menambahkan jenis surat');
    }

    public function update(Request $request, $id)
    {
        $letterType = LetterType::find($id);
        if (!$letterType) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        $request->validate([
            'type' => ['required', 'min:2', 'max:100'],
        ], [
            'type.required' => 'Nama harus diisi',
            'type.min' => 'Minimal nama adalah 2 karakter',
            'type.max' => 'Maximal nama adalah 100 karakter',
        ]);
        
        $data = [
            'type' => $request->input('type'),
        ];

        $letterType->update($data);

        return back()->with('success', 'Berhasil mengubah data jenis surat');
    }

    public function destroy($id)
    {
        $letterType = LetterType::find($id);
        if (!$letterType) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        $letterType->delete();

        return back()->with('success', 'Berhasil menghapus data jenis surat');
    }
}