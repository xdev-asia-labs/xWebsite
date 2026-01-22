'use client';

import { VStack } from '@xdev-asia/x-ui-react';
import { products } from '@/lib/products';
import ProductCard from './ProductCard';

export default function ProductsGallery() {
    return (
        <section className="min-h-screen px-6 py-20 bg-gradient-to-b from-neutral-900 to-neutral-950">
            <div className="max-w-7xl mx-auto">
                <VStack spacing={12}>
                    {/* Section Header */}
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 via-secondary-400 to-primary-400 bg-clip-text text-transparent animate-gradient">
                            Our Products
                        </h2>
                        <p className="text-xl text-neutral-400">
                            Professional macOS development tools built with modern technologies
                        </p>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </VStack>
            </div>
        </section>
    );
}
