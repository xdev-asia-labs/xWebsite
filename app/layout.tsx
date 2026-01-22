import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const inter = Inter({
    subsets: ['latin', 'vietnamese'],
    display: 'swap',
    variable: '--font-inter',
});

export const metadata: Metadata = {
    metadataBase: new URL('https://xdev.asia'),
    title: {
        default: 'xdev.asia - Premium Developer Tools & Components',
        template: '%s | xdev.asia',
    },
    description:
        'Create beautiful, modern applications with our suite of open-source tools: xKube for Kubernetes management, xInsight for macOS monitoring, xBrew for Homebrew, x-ui component library, and more.',
    keywords: [
        'developer tools',
        'kubernetes',
        'monitoring',
        'homebrew',
        'react components',
        'open source',
        'xdev',
        'xKube',
        'xInsight',
        'xBrew',
        'x-ui',
    ],
    authors: [{ name: 'xdev.asia', url: 'https://xdev.asia' }],
    creator: 'xdev.asia',
    publisher: 'xdev.asia',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://xdev.asia',
        siteName: 'xdev.asia',
        title: 'xdev.asia - Premium Developer Tools & Components',
        description:
            'Create beautiful, modern applications with our suite of open-source tools: xKube, xInsight, xBrew, x-ui, and more.',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'xdev.asia - Premium Developer Tools',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'xdev.asia - Premium Developer Tools & Components',
        description:
            'Create beautiful, modern applications with our suite of open-source tools.',
        images: ['/og-image.png'],
    },
    verification: {
        google: 'your-google-verification-code',
    },
    alternates: {
        canonical: 'https://xdev.asia',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={inter.variable}>
            <head>
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <meta name="theme-color" content="#0F172A" />
            </head>
            <body className={`${inter.className} antialiased`}>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
