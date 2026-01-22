'use client';

import { Card, VStack, HStack, Badge, Button } from '@xdev-asia/x-ui-react';
import { GithubIcon, ExternalLinkIcon, PackageIcon, AppleIcon } from 'lucide-react';
import { use3DTilt } from '@/lib/utils/3d-effects';
import type { Product } from '@/lib/products';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const tiltRef = use3DTilt({ max: 10, scale: 1.03 });

    const colorClasses = {
        primary: 'from-primary-500/20 to-primary-700/10',
        secondary: 'from-secondary-500/20 to-secondary-700/10',
        success: 'from-green-500/20 to-green-700/10',
        warning: 'from-amber-500/20 to-amber-700/10',
        error: 'from-red-500/20 to-red-700/10',
    };

    return (
        <div
            ref={tiltRef}
            className="h-full transition-all duration-300 ease-out"
            style={{
                transformStyle: 'preserve-3d',
            }}
        >
            <Card
                variant="glass"
                className="h-full glass-card hover:shadow-2xl transition-shadow duration-300"
            >
                <VStack spacing={6} className="p-8 h-full">
                    {/* Icon with gradient background */}
                    <div
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${colorClasses[product.color]} 
                        flex items-center justify-center text-5xl shadow-lg`}
                    >
                        {product.icon}
                    </div>

                    {/* Header */}
                    <VStack spacing={2} align="start" className="w-full">
                        <h3 className="text-2xl font-bold text-neutral-100">
                            {product.name}
                        </h3>
                        <Badge colorScheme={product.color} variant="solid">
                            {product.tagline}
                        </Badge>
                    </VStack>

                    {/* Description */}
                    <p className="text-neutral-300 text-sm leading-relaxed flex-grow">
                        {product.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 w-full">
                        {product.features.map((feature, idx) => (
                            <Badge
                                key={idx}
                                variant="outline"
                                colorScheme="neutral"
                                className="text-xs"
                            >
                                {feature}
                            </Badge>
                        ))}
                    </div>

                    {/* Links */}
                    <HStack spacing={3} className="w-full pt-4 border-t border-neutral-700/50">
                        {product.links.github && (
                            <Button
                                as="a"
                                href={product.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="solid"
                                colorScheme={product.color}
                                size="sm"
                                className="flex-1 gap-2"
                            >
                                <GithubIcon className="w-4 h-4" />
                                GitHub
                            </Button>
                        )}
                        {product.links.appStore && (
                            <Button
                                as="a"
                                href={product.links.appStore}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="outline"
                                colorScheme={product.color}
                                size="sm"
                                className="gap-2"
                            >
                                <AppleIcon className="w-4 h-4" />
                            </Button>
                        )}
                        {product.links.npm && (
                            <Button
                                as="a"
                                href={product.links.npm}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="outline"
                                colorScheme={product.color}
                                size="sm"
                                className="gap-2"
                            >
                                <PackageIcon className="w-4 h-4" />
                            </Button>
                        )}
                        {product.links.demo && (
                            <Button
                                as="a"
                                href={product.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="ghost"
                                colorScheme={product.color}
                                size="sm"
                                className="gap-2"
                            >
                                <ExternalLinkIcon className="w-4 h-4" />
                                Demo
                            </Button>
                        )}
                    </HStack>
                </VStack>
            </Card>
        </div>
    );
}
