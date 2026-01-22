'use client';

import { VStack, HStack, Card, Badge } from '@xdev-asia/x-ui-react';
import { GithubIcon, TwitterIcon, HeartIcon, LinkedinIcon, BookOpenIcon, CodeIcon } from 'lucide-react';
import { products } from '@/lib/products';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="px-6 py-16 bg-gradient-to-b from-neutral-950 to-black">
            <div className="max-w-7xl mx-auto">
                <Card variant="glass" className="glass-card p-8 md:p-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {/* Brand */}
                        <VStack spacing={4} align="start">
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold shadow-lg">
                                    X
                                </div>
                                <span className="text-xl font-bold text-neutral-100">xdev.asia</span>
                            </div>
                            <p className="text-sm text-neutral-400 leading-relaxed">
                                Professional macOS development tools built with modern technologies.
                            </p>
                            <HStack spacing={3}>
                                <a
                                    href="https://github.com/xdev-asia-labs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-lg bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors"
                                >
                                    <GithubIcon className="w-5 h-5 text-neutral-300" />
                                </a>
                                <a
                                    href="https://twitter.com/xdevasia"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-lg bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors"
                                >
                                    <TwitterIcon className="w-5 h-5 text-neutral-300" />
                                </a>
                                <a
                                    href="https://linkedin.com/company/xdev-asia"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-lg bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors"
                                >
                                    <LinkedinIcon className="w-5 h-5 text-neutral-300" />
                                </a>
                            </HStack>
                        </VStack>

                        {/* Products */}
                        <VStack spacing={4} align="start">
                            <h3 className="text-sm font-semibold text-neutral-100 uppercase tracking-wider">
                                Products
                            </h3>
                            <VStack spacing={2} align="start">
                                {products.map((product) => (
                                    <a
                                        key={product.id}
                                        href={product.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors"
                                    >
                                        {product.icon} {product.name}
                                    </a>
                                ))}
                            </VStack>
                        </VStack>

                        {/* Resources */}
                        <VStack spacing={4} align="start">
                            <h3 className="text-sm font-semibold text-neutral-100 uppercase tracking-wider">
                                Resources
                            </h3>
                            <VStack spacing={2} align="start">
                                <a
                                    href="https://blog.xdev.asia"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors flex items-center gap-2"
                                >
                                    <BookOpenIcon className="w-4 h-4" />
                                    Blog
                                </a>
                                <a
                                    href="https://github.com/xdev-asia-labs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors flex items-center gap-2"
                                >
                                    <GithubIcon className="w-4 h-4" />
                                    GitHub
                                </a>
                                <a
                                    href="https://github.com/xdev-asia-labs/x-ui"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors flex items-center gap-2"
                                >
                                    <CodeIcon className="w-4 h-4" />
                                    Documentation
                                </a>
                            </VStack>
                        </VStack>

                        {/* Legal */}
                        <VStack spacing={4} align="start">
                            <h3 className="text-sm font-semibold text-neutral-100 uppercase tracking-wider">
                                Legal
                            </h3>
                            <VStack spacing={2} align="start">
                                <button
                                    onClick={() => {
                                        const terms = document.getElementById('terms');
                                        terms?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors text-left"
                                >
                                    Terms of Service
                                </button>
                                <a
                                    href="https://github.com/xdev-asia-labs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-neutral-400 hover:text-neutral-100 transition-colors"
                                >
                                    Open Source Licenses
                                </a>
                            </VStack>
                        </VStack>
                    </div>

                    {/* Bottom Bar */}
                    <div className="flex flex-col md:flex-row items-center justify-between pt-8 mt-8 border-t border-neutral-800/50 gap-4">
                        <p className="text-sm text-neutral-500">
                            © {currentYear} xdev.asia. All rights reserved.
                        </p>
                        <HStack spacing={2}>
                            <Badge variant="outline" colorScheme="neutral" className="text-xs">
                                <HeartIcon className="w-3 h-3 mr-1 inline" />
                                Built with x-ui
                            </Badge>
                            <Badge variant="outline" colorScheme="neutral" className="text-xs">
                                100% Open Source
                            </Badge>
                        </HStack>
                    </div>
                </Card>
            </div>
        </footer>
    );
}
