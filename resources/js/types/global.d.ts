import type { Auth } from '@/types/auth';
import type {
    Association,
    NotificationFeed,
    OrganizationSummary,
} from '@/types/platform';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            association: Association;
            organization: OrganizationSummary | null;
            notifications: NotificationFeed | null;
            sidebarOpen: boolean;
            [key: string]: unknown;
        };
    }
}
