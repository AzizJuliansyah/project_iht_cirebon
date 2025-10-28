import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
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
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, BookOpenText } from 'lucide-react';
import { useRoute } from 'ziggy-js';

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Surat',
        href: route('user.letter.index'),
    },
];

export default function Show({ letter }: LetterProps) {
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
                <Card>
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
                            <Link href={route('user.letter.index')}>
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
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
