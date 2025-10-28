import InputError from '@/components/input-error';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import useFlash from '@/hooks/use-flash';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { LetterProps } from '@/types/letter';
import { LetterType, LetterTypeProps } from '@/types/letter-type';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, BookOpenText, CheckCircle, Plus } from 'lucide-react';
import { useState } from 'react';
import { useRoute } from 'ziggy-js';

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Surat',
        href: route('user.letter.index'),
    },
];

export default function Edit({ letter, letterTypes }: LetterProps) {
    const flash = useFlash();
    
    const { data, setData, post, processing, errors } = useForm<{
        subject: string;
        description: string;
        letter_type_id: string;
        file_pdf: File | null;
        _method: string;
    }>({
        subject: letter.subject,
        description: letter.description,
        letter_type_id: String(letter.letter_type_id),
        file_pdf: null,
        _method: 'PUT',
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        post(route('user.letter.update', letter.id))
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Surat" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {flash?.success && (
                    <Alert className="border-green-500 bg-green-50 text-green-800">
                        <CheckCircle />
                        <AlertTitle>Berhasil</AlertTitle>
                        <AlertDescription>{flash.success}</AlertDescription>
                    </Alert>
                )}
                {flash?.error && (
                    <Alert className="border-red-500 bg-red-50 text-red-800">
                        <CheckCircle />
                        <AlertTitle>Gagal</AlertTitle>
                        <AlertDescription>{flash.error}</AlertDescription>
                    </Alert>
                )}

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpenText />
                                Ajukan Surat
                            </CardTitle>
                            <CardDescription>
                                Isi formulir untuk input surat
                            </CardDescription>
                        </div>
                        <div>
                            <Link href={route('user.letter.index')}>
                                <Button>
                                    <ArrowLeft /> Kembali
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="subject">Judul Pengajuan</Label>
                                <Input
                                    id="subject"
                                    type="text"
                                    name="subject"
                                    className={`${errors.subject ? 'border-red-500 focus:border-red-500' : ''}`}
                                    value={data.subject}
                                    onChange={(input) => {
                                        setData('subject', input.target.value);
                                    }}
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="subject"
                                    placeholder="Masukan jenis surat"
                                />
                                <InputError message={errors.subject} />
                            </div>

                            <div>
                                <Label htmlFor="description">
                                    Deskripsi Pengajuan
                                </Label>
                                <Textarea
                                    id="description"
                                    name="description"
                                    className={`${errors.description ? 'border-red-500 focus:border-red-500' : ''}`}
                                    value={data.description}
                                    onChange={(input) => {
                                        setData(
                                            'description',
                                            input.target.value,
                                        );
                                    }}
                                    tabIndex={1}
                                    autoComplete="description"
                                    placeholder="Masukan jenis surat"
                                />
                                <InputError message={errors.description} />
                            </div>

                            <div>
                                <Label htmlFor="description">Jenis Surat</Label>
                                <Select
                                    value={data.letter_type_id}
                                    onValueChange={(value) => {
                                        setData('letter_type_id', value);
                                    }}
                                >
                                    <SelectTrigger
                                        className={`${errors.letter_type_id ? 'border-red-500 focus:border-red-500' : ''}`}
                                        tabIndex={1}
                                    >
                                        <SelectValue placeholder="Pilih jenis surat"></SelectValue>
                                    </SelectTrigger>

                                    <SelectContent>
                                        {letterTypes.length > 0 ? (
                                            letterTypes.map((item) => (
                                                <SelectItem
                                                    key={item.id}
                                                    value={String(item.id)}
                                                >
                                                    {item.type}
                                                </SelectItem>
                                            ))
                                        ) : (
                                            <></>
                                        )}
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.letter_type_id} />
                            </div>

                            <div>
                                <Label htmlFor="file_pdf">File Pengajuan</Label>

                                {letter.file_pdf && (
                                    <iframe src={`/storage/letters/${letter.file_pdf}`} width={'800px'} height={'600px'} className='mb-2'></iframe>
                                )}

                                <Input
                                    id="file_pdf"
                                    type="file"
                                    name="file_pdf"
                                    className={`${errors.file_pdf ? 'border-red-500 focus:border-red-500' : ''}`}
                                    onChange={(input) => {
                                        setData('file_pdf', input.target.files ? input.target.files[0] : null);
                                    }}
                                    tabIndex={1}
                                    autoComplete="file_pdf"
                                    placeholder="Masukan jenis surat"
                                />
                                <InputError message={errors.file_pdf} />
                            </div>

                            <div>
                                <Button type='submit'>Submit</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>



            
        </AppLayout>
    );
}
