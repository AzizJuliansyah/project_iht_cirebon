import InputError from '@/components/input-error';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import useFlash from '@/hooks/use-flash';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { UniversityOfficial, UniversityOfficialProps } from '@/types/university-official';
import { Head, useForm, usePage } from '@inertiajs/react';
import { BookOpenText, CheckCircle, Plus, UserCircle } from 'lucide-react';
import { useState } from 'react';
import { useRoute } from 'ziggy-js';

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Petinggi Universitas',
        href: route('admin.university-official.index'),
    },
];

export default function Index({ universityOfficials }: UniversityOfficialProps) {
    const flash = useFlash()
    const [dialogInput, setDialogInput] = useState(false);
    const [dialogDelete, setDialogDelete] = useState(false);

    const [editingData, setEditingData] = useState<UniversityOfficial | null>(null)
    const [deletingData, setDeletingData] = useState<UniversityOfficial | null>(null)


    const {data, setData, post, put, delete: destroy, processing, errors, reset} = useForm({
        name: '',
        position: '',
        faculty: '',
    });

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (editingData) {
            put(route('admin.university-official.update', editingData.id), {
                onSuccess: () => {
                    setDialogInput(false);
                    setEditingData(null);
                    reset();
                },
            });
        } else {
            post(route('admin.university-official.store'), {
                onSuccess: () => {
                    setDialogInput(false);
                    reset();
                },
            });
        }
        
    }

    function handleDestroy() {
        if (!deletingData) return;

        destroy(route('admin.university-official.destroy', deletingData.id), {
            onSuccess: () => {
                setDialogDelete(false);
                setDeletingData(null);
            },
        });
    } 

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Petinggi Universitas" />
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
                                Petinggi Universitas
                            </CardTitle>
                            <CardDescription>
                                Kelola data petinggi universitas
                            </CardDescription>
                        </div>
                        <div>
                            <Button
                                onClick={() => {
                                    setDialogInput(true);
                                    reset();
                                }}
                            >
                                <Plus /> Tambah Data
                            </Button>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>No</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Posisi</TableHead>
                                    <TableHead>Fakultas</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {universityOfficials.length > 0 ? (
                                    universityOfficials.map((item, index) => (
                                        <TableRow>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item.name}</TableCell>
                                            <TableCell>
                                                {item.position}
                                            </TableCell>
                                            <TableCell>
                                                {item.faculty}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant={'secondary'}
                                                        size={'sm'}
                                                        onClick={() => {
                                                            setDialogInput(
                                                                true,
                                                            );
                                                            setEditingData(
                                                                item,
                                                            );
                                                            setData({
                                                                name: item.name,
                                                                position:
                                                                    item.position,
                                                                faculty:
                                                                    item.faculty,
                                                            });
                                                        }}
                                                    >
                                                        Edit
                                                    </Button>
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
                                        <TableCell colSpan={5}>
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

            <Dialog open={dialogInput} onOpenChange={setDialogInput}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Form petinggi universitas</DialogTitle>
                        <DialogDescription>
                            Isi formulir untuk input petinggi universitas
                        </DialogDescription>
                    </DialogHeader>

                    <CardContent className="p-0">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <Label htmlFor="name">Nama</Label>
                                <Input
                                    id="name"
                                    type="name"
                                    name="name"
                                    className={`${errors.name ? 'border-red-500 focus:border-red-500' : ''}`}
                                    value={data.name}
                                    onChange={(input) => {
                                        setData('name', input.target.value);
                                    }}
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    placeholder="Masukan nama petinggi"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div>
                                <Label htmlFor="position">Posisi</Label>
                                <Input
                                    id="position"
                                    type="position"
                                    name="position"
                                    className={`${errors.position ? 'border-red-500 focus:border-red-500' : ''}`}
                                    value={data.position}
                                    onChange={(input) => {
                                        setData('position', input.target.value);
                                    }}
                                    tabIndex={1}
                                    autoComplete="position"
                                    placeholder="Masukan posisi petinggi"
                                />
                                <InputError message={errors.position} />
                            </div>

                            <div>
                                <Label htmlFor="faculty">Fakultas</Label>
                                <Input
                                    id="faculty"
                                    type="faculty"
                                    name="faculty"
                                    className={`${errors.faculty ? 'border-red-500 focus:border-red-500' : ''}`}
                                    value={data.faculty}
                                    onChange={(input) => {
                                        setData('faculty', input.target.value);
                                    }}
                                    tabIndex={1}
                                    autoComplete="faculty"
                                    placeholder="Masukan fakultas petinggi"
                                />
                                <InputError message={errors.faculty} />
                            </div>

                            <div className="flex items-center justify-end gap-2">
                                <Button
                                    type="button"
                                    variant={'ghost'}
                                    onClick={() => {
                                        setDialogInput(false);
                                        setEditingData(null);
                                        reset();
                                    }}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit">Submit</Button>
                            </div>
                        </form>
                    </CardContent>
                </DialogContent>
            </Dialog>

            <Dialog open={dialogDelete} onOpenChange={setDialogDelete}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hapus petinggi universitas</DialogTitle>
                        <DialogDescription>
                            Apakah anda yakin ingin menghapus petinggi universitas <span className='font-medium'>{deletingData?.name}</span>?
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
                            <Button type="submit" variant={'destructive'} onClick={handleDestroy}>Hapus</Button>
                        </div>
                    </CardContent>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}
