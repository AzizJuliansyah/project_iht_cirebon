import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { UserCircle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const { auth } = usePage().props


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader className='flex flex-row items-start'>
                        <UserCircle />
                        <div>
                            <CardTitle>{auth?.user?.name}</CardTitle>
                            <CardDescription>{auth?.user?.email}</CardDescription>
                            <CardDescription>
                                Anda login sebagai{' '}
                                <span className="font-medium text-gray-600">
                                    {auth?.user?.admin ? 'Admin' : 'User'}
                                </span>
                            </CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            </div>
        </AppLayout>
    );
}
