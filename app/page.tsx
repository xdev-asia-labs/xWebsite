import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ProductsGallery from '@/components/ProductsGallery';
import AboutSection from '@/components/AboutSection';
import TermsOfService from '@/components/TermsOfService';
import Footer from '@/components/Footer';
import { products } from '@/lib/products';

export const metadata: Metadata = {
    title: 'Home',
    description:
        'Discover premium open-source developer tools: xKube for Kubernetes, xInsight for macOS monitoring, xBrew for Homebrew management, and x-ui component library.',
    openGraph: {
        title: 'xdev.asia - Premium Developer Tools & Components',
        description:
            'Create beautiful, modern applications with our suite of open-source tools.',
        url: 'https://xdev.asia',
        type: 'website',
    },
};

// Generate structured data for SEO
function generateProductsStructuredData() {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: products.map((product, index) => ({
            '@type': 'SoftwareApplication',
            position: index + 1,
            name: product.name,
            description: product.description,
            applicationCategory: 'DeveloperApplication',
            offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
            },
            author: {
                '@type': 'Organization',
                name: 'xdev.asia',
            },
        })),
    };
}

export default function HomePage() {
    return (
        <>
            {/* Structured Data for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(generateProductsStructuredData()),
                }}
            />

            <div className="min-h-screen bg-gradient-to-b from-neutral-950 to-black">
                {/* Fixed Navigation */}
                <Navigation />

                {/* Main Content */}
                <div className="flex flex-col gap-0">
                    {/* Hero Section */}
                    <HeroSection />

                    {/* Products Gallery */}
                    <div id="products">
                        <ProductsGallery />
                    </div>

                    {/* About Section */}
                    <div id="about">
                        <AboutSection />
                    </div>

                    {/* Terms of Service */}
                    <TermsOfService />

                    {/* Footer */}
                    <Footer />
                </div>
            </div>
        </>
    );
}
