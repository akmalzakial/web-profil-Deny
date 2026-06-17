<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePoliticalCareerRequest;
use App\Http\Requests\Admin\UpdatePoliticalCareerRequest;
use App\Models\PoliticalCareer;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PoliticalCareerController extends Controller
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

        $politicalCareers = PoliticalCareer::where('profile_id', $profile->id)
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('admin/political-career/index', [
            'politicalCareers' => $politicalCareers,
            'profileId' => $profile->id,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePoliticalCareerRequest $request): RedirectResponse
    {
        $profile = Profile::first() ?? Profile::create([
            'name' => 'Nama Belum Diatur',
            'position' => 'Jabatan Belum Diatur',
            'party' => 'Partai Belum Diatur',
        ]);

        $data = $request->validated();
        $data['profile_id'] = $profile->id;

        if (! isset($data['sort_order'])) {
            $data['sort_order'] = (PoliticalCareer::where('profile_id', $profile->id)->max('sort_order') ?? 0) + 1;
        }

        PoliticalCareer::create($data);

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat karir politik berhasil ditambahkan.',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePoliticalCareerRequest $request, PoliticalCareer $politicalCareer): RedirectResponse
    {
        $politicalCareer->update($request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat karir politik berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(PoliticalCareer $politicalCareer): RedirectResponse
    {
        $politicalCareer->delete();

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat karir politik berhasil dihapus.',
        ]);
    }
}
