'use client';

import { HStack, Button } from '@xdev-asia/x-ui-react';
import { useXTheme } from '@xdev-asia/x-ui-react';
import { MoonIcon, SunIcon, MenuIcon } from 'lucide-react';

export default function Navigation() {
    const { theme, toggleTheme } = useXTheme();

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-neutral-800/50">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                            X
                        </div>
                        <span className="text-xl font-bold text-neutral-100">xdev.asia</span>
                    </button>

                    {/* Desktop Nav */}
                    <HStack spacing={4} className="hidden md:flex">
                        <button
                            onClick={() => scrollToSection('products')}
                            className="px-4 py-2 text-neutral-300 hover:text-neutral-100 transition-colors"
                        >
                            Products
                        </button>
                        <button
                            onClick={() => scrollToSection('about')}
                            className="px-4 py-2 text-neutral-300 hover:text-neutral-100 transition-colors"
                        >
                            About
                        </button>
                        <button
                            onClick={() => scrollToSection('terms')}
                            className="px-4 py-2 text-neutral-300 hover:text-neutral-100 transition-colors"
                        >
                            Terms
                        </button>
                        <Button
                            as="a"
                            href="https://blog.xdev.asia"
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="ghost"
                            colorScheme="primary"
                            size="sm"
                        >
                            Blog →
                        </Button>
                        <Button
                            onClick={toggleTheme}
                            variant="ghost"
                            colorScheme="neutral"
                            size="sm"
                            className="w-10 h-10 p-0"
                        >
                            {theme === 'dark' ? (
                                <SunIcon className="w-5 h-5" />
                            ) : (
                                <MoonIcon className="w-5 h-5" />
                            )}
                        </Button>
                    </HStack>

                    {/* Mobile Menu Button */}
                    <Button
                        variant="ghost"
                        colorScheme="neutral"
                        size="sm"
                        className="md:hidden"
                    >
                        <MenuIcon className="w-5 h-5" />
                    </Button>
                </div>
            </div>
        </nav>
    );
}
