import { cn } from '@/lib/utils';

/**
 * The association's logo.
 *
 * The artwork supplied is a black wordmark on a transparent ground, which
 * disappears on anything dark, so `tone="light"` serves a knockout copy whose
 * ink is white and whose flag colours are left alone. Both files are built
 * from public/logo.png: trimmed, cleaned of the compression artefacts the
 * original carried, and cut to 560px.
 *
 * `tone="auto"` is for a surface painted from the page background, which is
 * light or dark depending on the reader's scheme. It serves both copies and
 * lets CSS choose, because the component cannot know which one the browser
 * has settled on — the public header assumed light and went unreadable in
 * dark mode on a phone.
 */
export function BrandLogo({
    tone = 'dark',
    className,
}: {
    tone?: 'dark' | 'light' | 'auto';
    className?: string;
}) {
    if (tone === 'auto') {
        return (
            <>
                <BrandLogo className={cn('dark:hidden', className)} />
                <BrandLogo
                    tone="light"
                    className={cn('hidden dark:block', className)}
                />
            </>
        );
    }

    return (
        <img
            src={tone === 'light' ? '/brand/logo-light.png' : '/brand/logo.png'}
            width={560}
            height={226}
            alt="Zimbabwe Swimming"
            className={cn('w-auto', className)}
        />
    );
}
