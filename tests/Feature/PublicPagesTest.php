<?php

declare(strict_types=1);

use App\Models\Agenda;
use App\Models\Aspiration;
use App\Models\Banner;
use App\Models\Document;
use App\Models\Gallery;
use App\Models\News;
use App\Models\Profile;
use App\Models\Program;
use Illuminate\Support\Facades\Storage;

test('public pages are accessible and load successfully', function () {
    // Seed some initial data to avoid errors on page load
    $profile = Profile::factory()->create();
    Banner::factory()->count(2)->create(['is_active' => true]);
    Program::factory()->count(3)->create(['is_active' => true]);
    News::factory()->count(3)->create(['status' => 'published', 'published_at' => now()]);
    Gallery::factory()->count(4)->create(['is_active' => true]);
    Agenda::factory()->count(2)->create(['is_active' => true]);
    Document::factory()->count(2)->create();

    // 1. Home
    $this->get(route('home'))->assertOk()->assertInertia(fn ($page) => $page->component('public/home'));

    // 2. Profile
    $this->get(route('profile'))->assertOk()->assertInertia(fn ($page) => $page->component('public/profile'));

    // 3. Programs List
    $this->get(route('programs.index'))->assertOk()->assertInertia(fn ($page) => $page->component('public/programs/index'));

    // 4. News List
    $this->get(route('news.index'))->assertOk()->assertInertia(fn ($page) => $page->component('public/news/index'));

    // 5. Gallery
    $this->get(route('gallery.index'))->assertOk()->assertInertia(fn ($page) => $page->component('public/gallery'));

    // 6. Agenda
    $this->get(route('agenda.index'))->assertOk()->assertInertia(fn ($page) => $page->component('public/agenda'));

    // 7. Documents List
    $this->get(route('documents.index'))->assertOk()->assertInertia(fn ($page) => $page->component('public/documents'));

    // 8. Aspiration Form
    $this->get(route('aspirations.index'))->assertOk()->assertInertia(fn ($page) => $page->component('public/aspiration'));

    // 9. Contact
    $this->get(route('contact.index'))->assertOk()->assertInertia(fn ($page) => $page->component('public/contact'));
});

test('public users can view a single program details', function () {
    $program = Program::factory()->create(['is_active' => true]);

    $this->get(route('programs.show', $program))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('public/programs/show')
            ->has('program')
        );
});

test('public users cannot view inactive program', function () {
    $program = Program::factory()->create(['is_active' => false]);
    $this->get(route('programs.show', $program))->assertNotFound();
});

test('public users can view a news article details', function () {
    $news = News::factory()->create([
        'status' => 'published',
        'published_at' => now()->subDay(),
    ]);

    $this->get(route('news.show', $news))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('public/news/show')
            ->has('news')
            ->has('latestNews')
        );
});

test('public users cannot view draft news article', function () {
    $news = News::factory()->create(['status' => 'draft']);
    $this->get(route('news.show', $news))->assertNotFound();
});

test('public users can submit an aspiration', function () {
    $aspirationData = [
        'name' => 'Aditya Pratama',
        'email' => 'aditya@example.com',
        'phone' => '0812345678',
        'title' => 'Perbaikan Jalan Rusak',
        'message' => 'Jalan depan rumah kami berlubang besar dan membahayakan pengendara motor.',
    ];

    $response = $this->post(route('aspirations.store'), $aspirationData);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect();

    $this->assertDatabaseHas('aspirations', [
        'name' => 'Aditya Pratama',
        'email' => 'aditya@example.com',
        'title' => 'Perbaikan Jalan Rusak',
        'status' => 'new',
    ]);
});

test('aspiration submission requires name, email, title and message', function () {
    $response = $this->post(route('aspirations.store'), [
        'name' => '',
        'email' => 'not-an-email',
        'title' => '',
        'message' => '',
    ]);

    $response->assertSessionHasErrors(['name', 'email', 'title', 'message']);
});

test('public users can download document and download count increments', function () {
    Storage::fake('public');
    
    // Write fake pdf file
    Storage::disk('public')->put('documents/test-file.pdf', 'fake pdf content');

    $document = Document::factory()->create([
        'title' => 'Laporan Pertanggungjawaban',
        'file' => 'documents/test-file.pdf',
        'download_count' => 5,
    ]);

    $response = $this->get(route('documents.download', $document));
    
    $response->assertOk();
    
    $document->refresh();
    expect($document->download_count)->toBe(6);
});

test('public users cannot download private documents', function () {
    Storage::fake('public');
    Storage::disk('public')->put('documents/private-file.pdf', 'fake pdf content');

    $document = Document::factory()->create([
        'title' => 'Dokumen Rahasia',
        'file' => 'documents/private-file.pdf',
        'status' => 'private',
    ]);

    $response = $this->get(route('documents.download', $document));
    $response->assertForbidden();
});

test('public index page only displays public documents', function () {
    Document::query()->delete();
    
    $publicDoc = Document::factory()->create(['status' => 'public', 'title' => 'Laporan Publik']);
    $privateDoc = Document::factory()->create(['status' => 'private', 'title' => 'Laporan Privat']);

    $response = $this->get(route('documents.index'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->component('public/documents')
        ->has('documents.data', 1)
        ->where('documents.data.0.id', $publicDoc->id)
    );
});
