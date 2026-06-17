<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreEducationRequest;
use App\Http\Requests\Admin\UpdateEducationRequest;
use App\Models\Education;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class EducationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $profile = Profile::first() ?? Profile::create([
            'name' => 'Nama Belum Diatur',
            'position' => 'Jabatan Belum Diatur',
            'party' => 'Partai Belum Diatur',
        ]);

        $educations = Education::where('profile_id', $profile->id)
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('admin/education/index', [
            'educations' => $educations,
            'profileId' => $profile->id,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreEducationRequest $request): RedirectResponse
    {
        $profile = Profile::first() ?? Profile::create([
            'name' => 'Nama Belum Diatur',
            'position' => 'Jabatan Belum Diatur',
            'party' => 'Partai Belum Diatur',
        ]);

        $data = $request->validated();
        $data['profile_id'] = $profile->id;

        if (! isset($data['sort_order'])) {
            $data['sort_order'] = (Education::where('profile_id', $profile->id)->max('sort_order') ?? 0) + 1;
        }

        Education::create($data);

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat pendidikan berhasil ditambahkan.',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateEducationRequest $request, Education $education): RedirectResponse
    {
        $education->update($request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat pendidikan berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Education $education): RedirectResponse
    {
        $education->delete();

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat pendidikan berhasil dihapus.',
        ]);
    }
}
