'use client';

import { VStack, HStack, Button } from '@xdev-asia/x-ui-react';
import { SparklesIcon, ArrowRightIcon, GithubIcon } from 'lucide-react';
import { useParallax } from '@/lib/utils/3d-effects';

export default function HeroSection() {
    const parallaxRef = useParallax(0.3);

    const scrollToProducts = () => {
        const productsSection = document.getElementById('products');
        productsSection?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
            {/* Animated background */}
            <div
                ref={parallaxRef}
                className="absolute inset-0 -z-10"
            >
                <div className="absolute top-20 left-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl" />
            </div>

            {/* Content */}
            <div className="max-w-5xl mx-auto text-center z-10">
                <VStack spacing={8}>
                    {/* Logo/Brand */}
                    <div className="flex items-center gap-4 justify-center">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-2xl shadow-primary-500/50">
                            <SparklesIcon className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-7xl font-bold bg-gradient-to-r from-neutral-100 to-neutral-400 bg-clip-text text-transparent">
                            xdev.asia
                        </h1>
                    </div>

                    {/* Tagline */}
                    <p className="text-3xl font-semibold text-neutral-300 max-w-3xl">
                        Professional macOS Development Tools
                    </p>

                    {/* Description */}
                    <p className="text-xl text-neutral-400 max-w-2xl leading-relaxed">
                        Building beautiful, powerful, and user-friendly tools for developers.
                        From Kubernetes management to system monitoring, we create software
                        that enhances your workflow.
                    </p>

                    {/* Stats */}
                    <HStack spacing={8} className="pt-4">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-primary-400">5</div>
                            <div className="text-sm text-neutral-500">Products</div>
                        </div>
                        <div className="w-px h-12 bg-neutral-700" />
                        <div className="text-center">
                            <div className="text-4xl font-bold text-secondary-400">100%</div>
                            <div className="text-sm text-neutral-500">Open Source</div>
                        </div>
                        <div className="w-px h-12 bg-neutral-700" />
                        <div className="text-center">
                            <div className="text-4xl font-bold text-success-400">macOS</div>
                            <div className="text-sm text-neutral-500">Native</div>
                        </div>
                    </HStack>

                    {/* CTAs */}
                    <HStack spacing={4} className="pt-6">
                        <Button
                            size="lg"
                            colorScheme="primary"
                            variant="solid"
                            onClick={scrollToProducts}
                            className="gap-2 shadow-lg shadow-primary-500/50"
                        >
                            Explore Products
                            <ArrowRightIcon className="w-5 h-5" />
                        </Button>
                        <Button
                            as="a"
                            href="https://github.com/xdev-asia-labs"
                            target="_blank"
                            rel="noopener noreferrer"
                            size="lg"
                            colorScheme="neutral"
                            variant="outline"
                            className="gap-2"
                        >
                            <GithubIcon className="w-5 h-5" />
                            GitHub
                        </Button>
                    </HStack>
                </VStack>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-neutral-600 rounded-full flex items-start justify-center p-2">
                    <div className="w-1 h-3 bg-neutral-500 rounded-full" />
                </div>
            </div>
        </section>
    );
}
