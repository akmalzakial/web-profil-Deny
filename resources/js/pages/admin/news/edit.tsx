import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Save, ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { FileUpload } from '@/components/ui/file-upload';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Editor } from '@tinymce/tinymce-react';
import { toast } from 'sonner';
import type { News } from '@/types';

type NewsEditProps = {
    news: News;
};

export default function NewsEdit({ news }: NewsEditProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: news.title,
        slug: news.slug,
        thumbnail: (news.thumbnail as string | null | File) || null,
        content: news.content,
        status: news.status,
        _method: 'PUT', // Spoof PUT request for file upload update
    });

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const titleVal = e.target.value;
        setData((prev) => ({
            ...prev,
            title: titleVal,
            slug: titleVal
                .toLowerCase()
                .replace(/[^a-z0-9 -]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-'),
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Spoofed PUT request via POST
        post(`/admin/news/${news.slug}`, {
            forceFormData: true,
            onSuccess: () => {
                toast.success('Berita berhasil diperbarui!');
            },
            onError: () => {
                toast.error(
                    'Gagal memperbarui berita. Silakan periksa kembali input.',
                );
            },
        });
    };

    return (
        <>
            <Head title={`Edit Berita: ${news.title}`} />

            <div className="space-y-6">
                <PageHeader
                    title="Edit Berita"
                    description={`Memperbarui artikel "${news.title}"`}
                    action={
                        <Button
                            variant="outline"
                            asChild
                            className="rounded-lg"
                        >
                            <Link href="/admin/news">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Kembali
                            </Link>
                        </Button>
                    }
                />

                <form
                    onSubmit={handleSubmit}
                    className="grid gap-6 md:grid-cols-3"
                >
                    {/* Left Column - Main Details & Editor */}
                    <div className="space-y-6 md:col-span-2">
                        <Card className="rounded-2xl border-border">
                            <CardContent className="space-y-4 p-6">
                                <div className="space-y-1">
                                    <Label
                                        htmlFor="title"
                                        className="text-sm font-semibold"
                                    >
                                        Judul Berita
                                    </Label>
                                    <Input
                                        id="title"
                                        value={data.title}
                                        onChange={handleTitleChange}
                                        className="rounded-lg text-lg font-medium"
                                        required
                                    />
                                    {errors.title && (
                                        <p className="text-xs text-destructive">
                                            {errors.title}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <Label
                                        htmlFor="slug"
                                        className="text-xs font-semibold text-muted-foreground"
                                    >
                                        URL Slug
                                    </Label>
                                    <Input
                                        id="slug"
                                        value={data.slug}
                                        onChange={(e) =>
                                            setData('slug', e.target.value)
                                        }
                                        className="rounded-lg bg-muted/30 font-mono text-xs text-muted-foreground"
                                    />
                                    {errors.slug && (
                                        <p className="text-xs text-destructive">
                                            {errors.slug}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label
                                        htmlFor="content"
                                        className="text-sm font-semibold"
                                    >
                                        Isi Berita / Konten
                                    </Label>
                                    <Editor
                                        tinymceScriptSrc="https://cdn.jsdelivr.net/npm/tinymce@6/tinymce.min.js"
                                        value={data.content}
                                        onEditorChange={(content) =>
                                            setData('content', content)
                                        }
                                        init={{
                                            height: 500,
                                            menubar: false,
                                            plugins: [
                                                'advlist',
                                                'autolink',
                                                'lists',
                                                'link',
                                                'image',
                                                'charmap',
                                                'preview',
                                                'anchor',
                                                'searchreplace',
                                                'visualblocks',
                                                'code',
                                                'fullscreen',
                                                'insertdatetime',
                                                'media',
                                                'table',
                                                'code',
                                                'help',
                                                'wordcount',
                                            ],
                                            toolbar:
                                                'undo redo | blocks | ' +
                                                'bold italic forecolor | alignleft aligncenter ' +
                                                'alignright alignjustify | bullist numlist outdent indent | ' +
                                                'removeformat | help',
                                            content_style:
                                                'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                                            branding: false,
                                            promotion: false,
                                        }}
                                    />
                                    {errors.content && (
                                        <p className="text-xs text-destructive">
                                            {errors.content}
                                        </p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Media Cover & Status */}
                    <div className="space-y-6 md:col-span-1">
                        <Card className="rounded-2xl border-border">
                            <CardContent className="space-y-6 p-6">
                                <div className="space-y-1">
                                    <Label>Gambar Cover Berita</Label>
                                    <FileUpload
                                        accept="image/*"
                                        value={data.thumbnail}
                                        onChange={(file) =>
                                            setData('thumbnail', file)
                                        }
                                        error={errors.thumbnail}
                                        label=""
                                        description="Format JPG, PNG atau WEBP (max 5MB)"
                                    />
                                    {errors.thumbnail && (
                                        <p className="text-xs text-destructive">
                                            {errors.thumbnail}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <Label htmlFor="status">
                                        Status Publikasi
                                    </Label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(val) =>
                                            setData('status', val)
                                        }
                                    >
                                        <SelectTrigger className="rounded-lg">
                                            <SelectValue placeholder="Pilih Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="draft">
                                                Draft (Simpan Internal)
                                            </SelectItem>
                                            <SelectItem value="published">
                                                Terbitkan Publik
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && (
                                        <p className="text-xs text-destructive">
                                            {errors.status}
                                        </p>
                                    )}
                                </div>

                                <div className="border-t border-border pt-4">
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="flex w-full items-center justify-center gap-2 rounded-lg"
                                    >
                                        <Save className="h-4 w-4" />
                                        {processing
                                            ? 'Menyimpan...'
                                            : 'Perbarui Berita'}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </form>
            </div>
        </>
    );
}
