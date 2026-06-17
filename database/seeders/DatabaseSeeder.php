<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Agenda;
use App\Models\Aspiration;
use App\Models\Banner;
use App\Models\Contact;
use App\Models\Document;
use App\Models\Education;
use App\Models\Gallery;
use App\Models\News;
use App\Models\Organization;
use App\Models\PoliticalCareer;
use App\Models\Profile;
use App\Models\Setting;
use App\Models\User;
use App\Models\Program;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed Admin User
        User::factory()->create([
            'name' => 'Feny Irfany Muhammad',
            'email' => 'fenyirfany78@gmail.com',
            'password' => Hash::make('12345678'),
            'is_admin' => true,
        ]);

        // 2. Seed DPRD Member Profile
        $profile = Profile::create([
            'name' => 'H. Feny Irfany Muhammad',
            'photo' => null,
            'position' => 'Ketua DPRD',
            'party' => 'Partai Keadilan Sejahtera',
            'birth_place' => 'Jakarta',
            'birth_date' => '1978-06-12',
            'period' => '2024 - 2029',
            'dapil' => 'Dapil 3',
            'positions' => ['Ketua DPRD', 'Ketua Fraksi PKS', 'Anggota Komisi B'],
            'biography' => 'Lahir di Jakarta pada tanggal 12 Juni 1978. Menyelesaikan pendidikan dasar dan menengah di Jakarta sebelum melanjutkan studi sarjana ekonomi di Universitas Indonesia dan magister sains di Universitas Gadjah Mada. Aktif di berbagai organisasi kemasyarakatan dan kepemudaan sejak mahasiswa, hingga akhirnya terpilih sebagai anggota DPRD.',
            'vision' => 'Terwujudnya DPRD Kota/Kabupaten sebagai lembaga perwakilan rakyat yang kredibel, transparan, dan akuntabel guna mewujudkan masyarakat yang sejahtera dan berkeadilan.',
            'mission' => "1. Meningkatkan kualitas fungsi legislasi dalam pembentukan Peraturan Daerah yang berpihak pada kepentingan rakyat.\n2. Mengoptimalkan fungsi anggaran yang transparan dan memprioritaskan alokasi APBD untuk program kesejahteraan sosial.\n3. Meningkatkan fungsi pengawasan yang ketat dan efektif terhadap jalannya roda pemerintahan.\n4. Membuka ruang partisipasi publik yang seluas-luasnya untuk menyerap aspirasi konstituen secara langsung.",
        ]);

        // Seed Profile's Relations (Education, Organizations, Political Careers)
        Education::create([
            'profile_id' => $profile->id,
            'institution' => 'Universitas Indonesia',
            'level' => 'S1',
            'year_start' => '1997',
            'year_end' => '2001',
            'sort_order' => 1,
        ]);

        Education::create([
            'profile_id' => $profile->id,
            'institution' => 'Universitas Gadjah Mada',
            'level' => 'S2',
            'year_start' => '2003',
            'year_end' => '2005',
            'sort_order' => 2,
        ]);

        Organization::create([
            'profile_id' => $profile->id,
            'organization_name' => 'Ikatan Senat Mahasiswa Ekonomi Indonesia',
            'position' => 'Ketua Bidang Eksternal',
            'year' => '1999 - 2001',
            'sort_order' => 1,
        ]);

        Organization::create([
            'profile_id' => $profile->id,
            'organization_name' => 'Karang Taruna Kota/Kabupaten',
            'position' => 'Ketua Umum',
            'year' => '2008 - 2013',
            'sort_order' => 2,
        ]);

        PoliticalCareer::create([
            'profile_id' => $profile->id,
            'position' => 'Anggota Komisi Keuangan DPRD',
            'institution' => 'DPRD Kota/Kabupaten',
            'period' => '2014 - 2019',
            'sort_order' => 1,
        ]);

        PoliticalCareer::create([
            'profile_id' => $profile->id,
            'position' => 'Ketua Fraksi',
            'institution' => 'DPRD Kota/Kabupaten',
            'period' => '2019 - 2024',
            'sort_order' => 2,
        ]);

        PoliticalCareer::create([
            'profile_id' => $profile->id,
            'position' => 'Ketua DPRD',
            'institution' => 'DPRD Kota/Kabupaten',
            'period' => '2024 - Sekarang',
            'sort_order' => 3,
        ]);

        // 3. Seed Banners
        Banner::create([
            'image' => 'banners/banner-1.jpg',
            'title' => 'Selamat Datang di Website Resmi H. Ahmad Syarifuddin',
            'subtitle' => 'Menyampaikan aspirasi rakyat dengan transparansi dan dedikasi penuh.',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Banner::create([
            'image' => 'banners/banner-2.jpg',
            'title' => 'Kerja Nyata untuk Rakyat',
            'subtitle' => 'Fokus pada pembangunan infrastruktur daerah dan kesejahteraan UMKM.',
            'is_active' => true,
            'sort_order' => 2,
        ]);

        // 4. Seed Programs
        Program::create([
            'title' => 'Pemberdayaan UMKM Daerah',
            'thumbnail' => 'programs/program-1.jpg',
            'description' => 'Program pendampingan dan fasilitasi akses permodalan bagi UMKM lokal agar naik kelas dan go-digital.',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Program::create([
            'title' => 'Peningkatan Mutu Pendidikan Lokal',
            'thumbnail' => 'programs/program-2.jpg',
            'description' => 'Fasilitasi beasiswa bagi siswa berprestasi kurang mampu serta renovasi sarana prasarana sekolah di dapil.',
            'is_active' => true,
            'sort_order' => 2,
        ]);

        Program::create([
            'title' => 'Digitalisasi Layanan Publik',
            'thumbnail' => 'programs/program-3.jpg',
            'description' => 'Mendorong transparansi birokrasi melalui perwujudan sistem e-goverment dan kemudahan administrasi kependudukan.',
            'is_active' => true,
            'sort_order' => 3,
        ]);

        // 5. Seed News/Articles
        News::factory(10)->create(['status' => 'published']);
        News::factory(5)->create(['status' => 'draft']);

        // 6. Seed Gallery
        Gallery::create([
            'title' => 'Rapat Paripurna Pembahasan APBD 2026',
            'type' => 'image',
            'file' => 'galleries/gallery-1.jpg',
            'description' => 'Memimpin jalannya Rapat Paripurna ke-IV di Ruang Sidang Utama DPRD.',
            'is_active' => true,
        ]);

        Gallery::create([
            'title' => 'Kunjungan Kerja ke Sentra Kerajinan Kulit',
            'type' => 'image',
            'file' => 'galleries/gallery-2.jpg',
            'description' => 'Berdiskusi bersama pengrajin lokal membahas permodalan dan pemasaran produk.',
            'is_active' => true,
        ]);

        Gallery::create([
            'title' => 'Dokumentasi Wawancara Rencana Kerja DPRD',
            'type' => 'video',
            'file' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'description' => 'Wawancara eksklusif bersama media nasional mengenai target legislasi daerah.',
            'is_active' => true,
        ]);

        // 7. Seed Agendas
        Agenda::create([
            'title' => 'Rapat Paripurna DPRD',
            'location' => 'Gedung Sidang Utama DPRD',
            'date' => now()->addDays(2)->format('Y-m-d'),
            'time' => '09:00',
            'description' => 'Agenda rutin penyampaian rancangan perda inisiatif DPRD.',
            'is_active' => true,
        ]);

        Agenda::create([
            'title' => 'Reses Masa Persidangan I',
            'location' => 'Balai Desa Sukamaju, Dapil 3',
            'date' => now()->addDays(5)->format('Y-m-d'),
            'time' => '13:00',
            'description' => 'Menyerap aspirasi masyarakat dan konstituen daerah pemilihan 3 secara langsung.',
            'is_active' => true,
        ]);

        Agenda::create([
            'title' => 'Kunjungan Lapangan Pembangunan Jembatan',
            'location' => 'Kecamatan Caringin',
            'date' => now()->subDays(3)->format('Y-m-d'),
            'time' => '10:00',
            'description' => 'Meninjau progress perbaikan infrastruktur jalan dan jembatan penghubung desa.',
            'is_active' => true,
        ]);

        // 8. Seed Documents
        Document::create([
            'title' => 'Laporan Kinerja Anggota DPRD Tahun 2025',
            'category' => 'Laporan',
            'file' => 'documents/laporan_kinerja_2025.pdf',
            'file_size' => 2048576,
            'download_count' => 125,
            'status' => 'public',
        ]);

        Document::create([
            'title' => 'Rancangan Perda Ketertiban Umum 2026',
            'category' => 'Peraturan',
            'file' => 'documents/raperda_trantibum_2026.pdf',
            'file_size' => 1048576,
            'download_count' => 84,
            'status' => 'private',
        ]);

        // 9. Seed Aspirations
        Aspiration::factory(10)->create();

        // 10. Seed Contact Record
        Contact::create([
            'phone' => '+6281234567890',
            'email' => 'ahmad.syarifuddin@dprd.go.id',
            'address' => 'Gedung DPRD Lt. 2 Ruangan Fraksi PKS, Jl. Pahlawan No. 12, Indonesia',
            'maps_embed' => '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8248358!3d-6.1946394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTEnNDAuNyJTIDEwNsKwNDknMjkuNCJF!5e0!3m2!1sen!2sid!4v1623321456381!5m2!1sen!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>',
        ]);

        // 11. Seed Default Settings
        Setting::set('site_name', 'H. Ahmad Syarifuddin', 'general');
        Setting::set('site_description', 'Website Profil Resmi Ketua DPRD H. Ahmad Syarifuddin - Menyampaikan aspirasi rakyat.', 'general');
        Setting::set('footer_text', '© 2026 H. Ahmad Syarifuddin. All rights reserved. Website DPRD Profil.', 'general');
        Setting::set('facebook', 'https://facebook.com/dprd-ahmad', 'social_media');
        Setting::set('instagram', 'https://instagram.com/dprd_ahmad', 'social_media');
        Setting::set('tiktok', 'https://tiktok.com/@dprd_ahmad', 'social_media');
        Setting::set('youtube', 'https://youtube.com/@kangfenyirfanychanel8757', 'social_media');
        Setting::set('twitter', 'https://twitter.com/dprd_ahmad', 'social_media');
    }
}
