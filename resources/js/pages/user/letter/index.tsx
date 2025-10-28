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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import useFlash from '@/hooks/use-flash';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Letter, LetterProps } from '@/types/letter';
import { Head, Link, useForm } from '@inertiajs/react';
import { BookOpenText, CheckCircle, Plus } from 'lucide-react';
import { useState } from 'react';
import { useRoute } from 'ziggy-js';

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Surat',
        href: route('user.letter.index'),
    },
];

export default function Index({ letters, status }: LetterProps) {
    const flash = useFlash();

    const [dialogDelete, setDialogDelete] = useState(false);
    const [deletingData, setDeletingData] = useState<Letter | null>(null)
    const {delete: destroy} = useForm({});
    function handleDestroy() {
        if (!deletingData) return;

        destroy(route('user.letter.destroy', deletingData.id), {
            onSuccess: () => {
                setDialogDelete(false);
                setDeletingData(null);
            }
        })
    }

    function getLetterStatus(status: string) {
        switch (status) {
            case 'pending':
                return 'secondary'
            case 'approved':
                return 'outline'
            case 'rejected':
                return 'destructive'
        
            default:
                return 'default';
        }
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
                                Surat
                            </CardTitle>
                            <CardDescription>Kelola data surat</CardDescription>

                            <div className="flex items-center gap-2">
                                <Link
                                    href={route('user.letter.index', {
                                        status: 'pending',
                                    })}
                                >
                                    <Button
                                        variant={
                                            status === 'pending'
                                                ? 'ghost'
                                                : 'secondary'
                                        }
                                        size={'sm'}
                                    >
                                        Pending
                                    </Button>
                                </Link>
                                <Link
                                    href={route('user.letter.index', {
                                        status: 'approved',
                                    })}
                                >
                                    <Button
                                        variant={
                                            status === 'approved'
                                                ? 'ghost'
                                                : 'secondary'
                                        }
                                        size={'sm'}
                                    >
                                        Approved
                                    </Button>
                                </Link>
                                <Link
                                    href={route('user.letter.index', {
                                        status: 'rejected',
                                    })}
                                >
                                    <Button
                                        variant={
                                            status === 'rejected'
                                                ? 'ghost'
                                                : 'secondary'
                                        }
                                        size={'sm'}
                                    >
                                        Rejected
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        <div>
                            <Link href={route('user.letter.create')}>
                                <Button>
                                    <Plus /> Ajukan Surat
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No</TableHead>
                                    <TableHead>UUID</TableHead>
                                    <TableHead>Judul</TableHead>
                                    <TableHead>Deskripsi</TableHead>
                                    <TableHead>Jenis</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {letters.length > 0 ? (
                                    letters.map((item, index) => (
                                        <TableRow>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item.uuid}</TableCell>
                                            <TableCell>
                                                {item.subject}
                                            </TableCell>
                                            <TableCell>
                                                {item.description}
                                            </TableCell>
                                            <TableCell>
                                                {item.letter_type.type}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={getLetterStatus(
                                                        item.status,
                                                    )}
                                                    className="capitalize"
                                                >
                                                    {item.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        href={route(
                                                            'user.letter.show',
                                                            item.id,
                                                        )}
                                                    >
                                                        <Button
                                                            variant={'link'}
                                                            size={'sm'}
                                                        >
                                                            Detail
                                                        </Button>
                                                    </Link>
                                                    <Link
                                                        href={route(
                                                            'user.letter.edit',
                                                            item.id,
                                                        )}
                                                    >
                                                        <Button
                                                            variant={
                                                                'secondary'
                                                            }
                                                            size={'sm'}
                                                        >
                                                            Edit
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        variant={'destructive'}
                                                        size={'sm'}
                                                        onClick={() => {
                                                            setDialogDelete(
                                                                true,
                                                            );
                                                            setDeletingData(
                                                                item,
                                                            );
                                                        }}
                                                    >
                                                        Hapus
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={6}>
                                            <Alert className="border-yellow-500 bg-yellow-50 text-yellow-800">
                                                <AlertTitle>
                                                    Data Kosong
                                                </AlertTitle>
                                                <AlertDescription>
                                                    Belum ada data petinggi
                                                    universitas
                                                </AlertDescription>
                                            </Alert>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            <Dialog open={dialogDelete} onOpenChange={setDialogDelete}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hapus petinggi universitas</DialogTitle>
                        <DialogDescription>
                            Apakah anda yakin ingin menghapus petinggi
                            universitas{' '}
                            <span className="font-medium">
                                {deletingData?.subject}
                            </span>
                            ?
                        </DialogDescription>
                    </DialogHeader>

                    <CardContent className="p-0">
                        <div className="flex items-center justify-end gap-2">
                            <Button
                                type="button"
                                variant={'ghost'}
                                onClick={() => {
                                    setDialogDelete(false);
                                    setDeletingData(null);
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant={'destructive'}
                                onClick={handleDestroy}
                            >
                                Hapus
                            </Button>
                        </div>
                    </CardContent>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
