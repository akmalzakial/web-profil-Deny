<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreOrganizationRequest;
use App\Http\Requests\Admin\UpdateOrganizationRequest;
use App\Models\Organization;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class OrganizationController extends Controller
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

        $organizations = Organization::where('profile_id', $profile->id)
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('admin/organization/index', [
            'organizations' => $organizations,
            'profileId' => $profile->id,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreOrganizationRequest $request): RedirectResponse
    {
        $profile = Profile::first() ?? Profile::create([
            'name' => 'Nama Belum Diatur',
            'position' => 'Jabatan Belum Diatur',
            'party' => 'Partai Belum Diatur',
        ]);

        $data = $request->validated();
        $data['profile_id'] = $profile->id;

        if (! isset($data['sort_order'])) {
            $data['sort_order'] = (Organization::where('profile_id', $profile->id)->max('sort_order') ?? 0) + 1;
        }

        Organization::create($data);

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat organisasi berhasil ditambahkan.',
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateOrganizationRequest $request, Organization $organization): RedirectResponse
    {
        $organization->update($request->validated());

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat organisasi berhasil diperbarui.',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Organization $organization): RedirectResponse
    {
        $organization->delete();

        return redirect()->back()->with([
            'flash_type' => 'success',
            'flash_message' => 'Riwayat organisasi berhasil dihapus.',
        ]);
    }
}
