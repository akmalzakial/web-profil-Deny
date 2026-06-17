<?php

declare(strict_types=1);

use App\Models\Aspiration;
use App\Models\Contact;
use App\Models\Setting;
use App\Models\User;
use App\Models\News;
use App\Models\Document;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('non-admin users are forbidden from admin pages', function () {
    $user = User::factory()->create(['is_admin' => false]);
    $this->actingAs($user);

    $this->get(route('admin.dashboard'))->assertForbidden();
    $this->get(route('admin.aspiration.index'))->assertForbidden();
    $this->get(route('admin.contact.index'))->assertForbidden();
    $this->get(route('admin.settings.index'))->assertForbidden();
});

test('admin can view aspirations list', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    Aspiration::factory()->count(3)->create();

    $response = $this->get(route('admin.aspiration.index'));
    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('admin/aspiration/index')
        ->has('aspirations.data', 3)
    );
});

test('admin can view single aspiration details', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $aspiration = Aspiration::factory()->create(['status' => 'new']);

    $response = $this->get(route('admin.aspiration.show', $aspiration));
    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('admin/aspiration/show')
        ->has('aspiration')
    );

    // Verify it marks the aspiration as read
    $aspiration->refresh();
    expect($aspiration->read_at)->not->toBeNull();
});

test('admin can update aspiration status and notes', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $aspiration = Aspiration::factory()->create(['status' => 'new', 'admin_notes' => null]);

    $response = $this->patch(route('admin.aspiration.update-status', $aspiration), [
        'status' => 'processing',
        'admin_notes' => 'Telah dikoordinasikan dengan dinas PU.',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect();

    $aspiration->refresh();
    expect($aspiration->status)->toBe('processing');
    expect($aspiration->admin_notes)->toBe('Telah dikoordinasikan dengan dinas PU.');
});

test('admin can delete an aspiration', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $aspiration = Aspiration::factory()->create();

    $response = $this->delete(route('admin.aspiration.destroy', $aspiration));
    
    $response->assertSessionHasNoErrors();
    $response->assertRedirect(route('admin.aspiration.index'));

    expect(Aspiration::find($aspiration->id))->toBeNull();
});

test('admin can view and update contact page', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $contact = Contact::factory()->create();

    $response = $this->get(route('admin.contact.index'));
    $response->assertOk();

    $updateResponse = $this->put(route('admin.contact.update'), [
        'phone' => '0899999999',
        'email' => 'kantor@dewan.go.id',
        'address' => 'Jl. Baru No. 10',
        'maps_embed' => '<iframe></iframe>',
    ]);

    $updateResponse->assertSessionHasNoErrors();
    $updateResponse->assertRedirect();

    $contact->refresh();
    expect($contact->phone)->toBe('0899999999');
    expect($contact->email)->toBe('kantor@dewan.go.id');
    expect($contact->address)->toBe('Jl. Baru No. 10');
    expect($contact->maps_embed)->toBe('<iframe></iframe>');
});

test('admin can view and update settings', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    Setting::set('site_name', 'Nama Lama', 'general');
    Setting::set('facebook', 'https://facebook.com/lama', 'social_media');

    $response = $this->get(route('admin.settings.index'));
    $response->assertOk();

    // Test update general settings
    $generalResponse = $this->put(route('admin.settings.update'), [
        'group' => 'general',
        'settings' => [
            'site_name' => 'Nama Baru',
            'site_description' => 'Deskripsi Baru',
            'footer_text' => 'Teks Kaki',
        ],
    ]);
    $generalResponse->assertSessionHasNoErrors();
    
    // Test update social media settings
    $socialResponse = $this->put(route('admin.settings.update'), [
        'group' => 'social_media',
        'settings' => [
            'facebook' => 'https://facebook.com/baru',
            'instagram' => 'https://instagram.com/baru',
            'tiktok' => 'https://tiktok.com/@baru',
            'youtube' => 'https://youtube.com/baru',
            'twitter' => 'https://x.com/baru',
        ],
    ]);
    $socialResponse->assertSessionHasNoErrors();

    expect(Setting::get('site_name'))->toBe('Nama Baru');
    expect(Setting::get('site_description'))->toBe('Deskripsi Baru');
    expect(Setting::get('footer_text'))->toBe('Teks Kaki');
    expect(Setting::get('facebook'))->toBe('https://facebook.com/baru');
    expect(Setting::get('instagram'))->toBe('https://instagram.com/baru');
    expect(Setting::get('tiktok'))->toBe('https://tiktok.com/@baru');
    expect(Setting::get('youtube'))->toBe('https://youtube.com/baru');
    expect(Setting::get('twitter'))->toBe('https://x.com/baru');
});

test('admin can view news create form', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $response = $this->get(route('admin.news.create'));
    $response->assertOk();
    $response->assertInertia(fn ($page) => $page->component('admin/news/create'));
});

test('admin can create news article', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $response = $this->post(route('admin.news.store'), [
        'title' => 'Rapat Paripurna DPRD',
        'content' => 'Rapat ini membahas anggaran tahunan daerah.',
        'status' => 'published',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect(route('admin.news.index'));

    $this->assertDatabaseHas('news', [
        'title' => 'Rapat Paripurna DPRD',
        'status' => 'published',
    ]);
});

test('admin can view news edit form', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $news = News::factory()->create();

    $response = $this->get(route('admin.news.edit', $news));
    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('admin/news/edit')
        ->has('news')
    );
});

test('admin can update news article using spoofed PUT', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $news = News::factory()->create([
        'title' => 'Judul Awal',
        'content' => 'Konten awal.',
        'status' => 'draft',
    ]);

    // Use route named parameter which will output slug
    $response = $this->post(route('admin.news.update', $news), [
        '_method' => 'PUT',
        'title' => 'Judul Baru',
        'slug' => 'judul-baru',
        'content' => 'Konten baru yang lebih panjang.',
        'status' => 'published',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect(route('admin.news.index'));

    $news->refresh();
    expect($news->title)->toBe('Judul Baru');
    expect($news->slug)->toBe('judul-baru');
    expect($news->status)->toBe('published');
});

test('admin can toggle news status', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $news = News::factory()->create(['status' => 'draft']);

    $response = $this->patch(route('admin.news.toggle-status', $news));

    $response->assertSessionHasNoErrors();
    $response->assertRedirect();

    $news->refresh();
    expect($news->status)->toBe('published');

    $this->patch(route('admin.news.toggle-status', $news));
    expect($news->refresh()->status)->toBe('draft');
});

test('admin can delete news article', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $news = News::factory()->create();

    $response = $this->delete(route('admin.news.destroy', $news));
    
    $response->assertSessionHasNoErrors();
    $response->assertRedirect(route('admin.news.index'));

    expect(News::find($news->id))->toBeNull();
});

test('admin can view documents list', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    Document::factory()->count(3)->create();

    $response = $this->get(route('admin.document.index'));
    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('admin/document/index')
        ->has('documents.data', 3)
    );
});

test('admin can upload document with status', function () {
    Storage::fake('public');
    
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $file = UploadedFile::fake()->create('laporan.pdf', 500, 'application/pdf');

    $response = $this->post(route('admin.document.store'), [
        'title' => 'Laporan Keuangan',
        'category' => 'Laporan',
        'file' => $file,
        'status' => 'private',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect(route('admin.document.index'));

    $this->assertDatabaseHas('documents', [
        'title' => 'Laporan Keuangan',
        'status' => 'private',
    ]);
});

test('admin can update document status', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $this->actingAs($admin);

    $document = Document::factory()->create([
        'title' => 'Dokumen Awal',
        'category' => 'Lainnya',
        'status' => 'private',
    ]);

    $response = $this->post(route('admin.document.update', $document), [
        '_method' => 'PUT',
        'title' => 'Dokumen Baru',
        'category' => 'Laporan',
        'status' => 'public',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect(route('admin.document.index'));

    $document->refresh();
    expect($document->title)->toBe('Dokumen Baru');
    expect($document->status)->toBe('public');
});

