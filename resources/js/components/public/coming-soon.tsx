import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

/**
 * A section of the site that has nothing in it yet.
 *
 * The association is going live before every list behind the site is filled:
 * the records are still being collected, the first gala of the season has
 * not been swum, the technical committee has not ratified an accreditation
 * yet. Each of those pages says so in the same words and the same panel, so
 * a reader can tell an empty section from a broken one, and the sentence
 * under it says what has to happen before anything appears.
 */
export function ComingSoon({
    icon: Icon,
    children,
    className,
}: {
    icon?: LucideIcon;
    children?: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'rounded-xl border border-dashed border-border p-12 text-center sm:p-16',
                className,
            )}
        >
            {Icon && <Icon className="mx-auto size-8 text-muted-foreground" />}
            <p className={cn('font-medium', Icon && 'mt-4')}>Coming soon</p>
            {children && (
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                    {children}
                </p>
            )}
        </div>
    );
}
