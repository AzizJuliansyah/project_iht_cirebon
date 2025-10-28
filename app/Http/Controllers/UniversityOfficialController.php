<?php

namespace App\Http\Controllers;

use App\Models\UniversityOfficial;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UniversityOfficialController extends Controller
{
    public function index()
    {
        $universityOfficials = UniversityOfficial::all();

        return Inertia::render('admin/university-official/index', [
            'universityOfficials' => $universityOfficials,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => ['required', 'min:2', 'max:100'],
            'position' => ['required', 'min:2', 'max:100'],
            'faculty' => ['nullable', 'min:2', 'max:100'],
        ], [
            'name.required' => 'Nama harus diisi',
            'name.min' => 'Minimal nama adalah 2 karakter',
            'name.max' => 'Maximal nama adalah 100 karakter',

            'position.required' => 'Posisi harus diisi',
            'position.min' => 'Minimal posisi adalah 2 karakter',
            'position.max' => 'Maximal posisi adalah 100 karakter',

            'faculty.min' => 'Minimal fakultas adalah 2 karakter',
            'faculty.max' => 'Maximal fakultas adalah 100 karakter',
        ]);
        
        $data = [
            'name' => $request->input('name'),
            'position' => $request->input('position'),
            'faculty' => $request->input('faculty'),
        ];

        UniversityOfficial::create($data);

        return back()->with('success', 'Berhasil menambahkan petinggi universitas');
    }

    public function update(Request $request, $id)
    {
        $universityOfficial = UniversityOfficial::find($id);
        if (!$universityOfficial) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        $request->validate([
            'name' => ['required', 'min:2', 'max:100'],
            'position' => ['required', 'min:2', 'max:100'],
            'faculty' => ['nullable', 'min:2', 'max:100'],
        ], [
            'name.required' => 'Nama harus diisi',
            'name.min' => 'Minimal nama adalah 2 karakter',
            'name.max' => 'Maximal nama adalah 100 karakter',

            'position.required' => 'Posisi harus diisi',
            'position.min' => 'Minimal posisi adalah 2 karakter',
            'position.max' => 'Maximal posisi adalah 100 karakter',

            'faculty.min' => 'Minimal fakultas adalah 2 karakter',
            'faculty.max' => 'Maximal fakultas adalah 100 karakter',
        ]);
        
        $data = [
            'name' => $request->input('name'),
            'position' => $request->input('position'),
            'faculty' => $request->input('faculty'),
        ];

        $universityOfficial->update($data);

        return back()->with('success', 'Berhasil mengubah data petinggi universitas');
    }

    public function destroy($id)
    {
        $universityOfficial = UniversityOfficial::find($id);
        if (!$universityOfficial) {
            return back()->with('error', 'Gagal, ID tidak ditemukan');
        }

        $universityOfficial->delete();

        return back()->with('success', 'Berhasil menghapus data petinggi universitas');
    }
}