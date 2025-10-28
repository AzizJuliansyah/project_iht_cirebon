import { PageProps as InertiaPageProps } from '@inertiajs/core';
import { User } from '.';

// export interface User {
//     id: number;
//     name: string;
//     email: string;
//     admin: boolean;
// }

declare module '@inertiajs/core' {
    interface PageProps extends InertiaPageProps {
        auth?: {
            user?: User
        }
    }
}