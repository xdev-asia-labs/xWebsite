'use client';

import { ThemeProvider } from '@xdev-asia/x-ui-react';

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider defaultTheme="dark">
            {children}
        </ThemeProvider>
    );
}
