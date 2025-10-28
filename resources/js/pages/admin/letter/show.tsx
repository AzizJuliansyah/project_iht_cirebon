import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
} from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { LetterProps } from '@/types/letter';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, BookOpenText } from 'lucide-react';
import { useRoute } from 'ziggy-js';

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Surat',
        href: route('admin.letter.index'),
    },
];

export default function Show({ letter, universityOfficials }: LetterProps) {
    const { data, setData, put, errors } = useForm({
        university_official_id: letter.university_official_id ? String(
            letter.university_official_id,
        ) : '',
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        put(route('admin.letter.approve', letter.id));
    }

    function getLetterStatus(status: string) {
        switch (status) {
            case 'pending':
                return 'secondary';
            case 'approved':
                return 'outline';
            case 'rejected':
                return 'destructive';

            default:
                return 'default';
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Surat" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card className="mb-12">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpenText />
                                Surat
                            </CardTitle>
                            <CardDescription>
                                Detail data surat {letter.subject}
                            </CardDescription>
                        </div>
                        <div>
                            <Link href={route('admin.letter.index')}>
                                <Button>
                                    <ArrowLeft /> Kembali
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <Table className="border">
                            <TableBody>
                                <TableRow>
                                    <TableHead>Yang mengajukan</TableHead>
                                    <TableCell>
                                        {letter.user ? (
                                            <span>
                                                {letter.user.name} -{' '}
                                                {letter.user.email}
                                            </span>
                                        ) : (
                                            <>-</>
                                        )}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Judul</TableHead>
                                    <TableCell>{letter.subject}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Deskripsi</TableHead>
                                    <TableCell>{letter.description}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Jenis Surat</TableHead>
                                    <TableCell>
                                        {letter.letter_type.type}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Status Surat</TableHead>
                                    <TableCell>
                                        <Badge
                                            variant={getLetterStatus(
                                                letter.status,
                                            )}
                                            className="capitalize"
                                        >
                                            {letter.status}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Disetujui oleh</TableHead>
                                    <TableCell>
                                        {letter.university_official ? (
                                            <span>
                                                {
                                                    letter.university_official
                                                        .name
                                                }{' '}
                                                -{' '}
                                                {
                                                    letter.university_official
                                                        .position
                                                }{' '}
                                                {
                                                    letter.university_official
                                                        .faculty
                                                }
                                            </span>
                                        ) : (
                                            <>-</>
                                        )}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>Tanggal disetujui</TableHead>
                                    <TableCell>
                                        {letter.approved_at ? (
                                            <span>{letter.approved_at}</span>
                                        ) : (
                                            <>-</>
                                        )}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableHead>File Surat</TableHead>
                                    <TableCell>
                                        {letter.file_pdf && (
                                            <iframe
                                                src={`/storage/letters/${letter.file_pdf}`}
                                                width={'100%'}
                                                height={'600px'}
                                            ></iframe>
                                        )}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>

                        <Card className="mt-12">
                            <CardHeader>
                                <CardTitle>Setujui Surat</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit}>
                                    <div>
                                        <Select
                                            value={data.university_official_id}
                                            onValueChange={(value) => {
                                                setData(
                                                    'university_official_id',
                                                    value,
                                                );
                                            }}
                                        >
                                            <SelectTrigger
                                                className={`${errors.university_official_id ? 'border-red-500 focus:border-red-500' : ''}`}
                                                tabIndex={1}
                                            >
                                                <SelectValue placeholder="Pilih petinggi universitas"></SelectValue>
                                            </SelectTrigger>

                                            <SelectContent>
                                                {universityOfficials.length >
                                                0 ? (
                                                    universityOfficials.map(
                                                        (item) => (
                                                            <SelectItem
                                                                key={item.id}
                                                                value={String(
                                                                    item.id,
                                                                )}
                                                            >
                                                                {item.name} -{' '}
                                                                {item.position}{' '}
                                                                {item.faculty}
                                                            </SelectItem>
                                                        ),
                                                    )
                                                ) : (
                                                    <></>
                                                )}
                                            </SelectContent>
                                        </Select>
                                        <InputError
                                            message={
                                                errors.university_official_id
                                            }
                                        />
                                    </div>

                                    <div className="mt-4 flex items-center gap-2">
                                        {(letter.status === 'pending' || letter.status === 'rejected') && (
                                                <Button type="submit">
                                                    Setujui
                                                </Button>
                                        )}
                                        <Link
                                            href={route(
                                                'admin.letter.reject',
                                                letter.id,
                                            )}
                                        >
                                            <Button variant={'destructive'}>
                                                Tolak
                                            </Button>
                                        </Link>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
