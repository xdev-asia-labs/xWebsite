'use client';

import { Card, VStack, HStack, Button } from '@xdev-asia/x-ui-react';
import { ArrowLeftIcon, ScaleIcon } from 'lucide-react';

export default function TermsOfService() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section id="terms" className="min-h-screen px-6 py-20 bg-gradient-to-b from-neutral-900 to-neutral-950">
            <div className="max-w-4xl mx-auto">
                <VStack spacing={8}>
                    {/* Header */}
                    <div className="text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <ScaleIcon className="w-12 h-12 text-primary-400" />
                        </div>
                        <h1 className="text-5xl font-bold mb-4 text-neutral-100">
                            Terms of Service
                        </h1>
                        <p className="text-neutral-400">
                            Last updated: January 22, 2026
                        </p>
                    </div>

                    {/* Content */}
                    <Card variant="glass" className="glass-card p-8 md:p-12">
                        <VStack spacing={8} align="start">
                            {/* Acceptable Use */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-100 mb-4">
                                    1. Acceptable Use
                                </h2>
                                <p className="text-neutral-300 leading-relaxed">
                                    All xdev tools are provided "as-is" for personal and commercial use.
                                    You may use our software for any lawful purpose. We encourage you
                                    to explore, modify, and extend our tools to fit your needs.
                                </p>
                            </div>

                            {/* Open Source License */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-100 mb-4">
                                    2. Open Source License
                                </h2>
                                <p className="text-neutral-300 leading-relaxed mb-4">
                                    Most xdev projects are licensed under the MIT License, which permits:
                                </p>
                                <ul className="list-disc list-inside text-neutral-300 space-y-2 ml-4">
                                    <li>Commercial and private use</li>
                                    <li>Modification and distribution</li>
                                    <li>Sublicensing</li>
                                </ul>
                                <p className="text-neutral-400 text-sm mt-4">
                                    Please refer to individual repository LICENSE files for specific terms.
                                </p>
                            </div>

                            {/* Privacy */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-100 mb-4">
                                    3. Privacy & Data Collection
                                </h2>
                                <p className="text-neutral-300 leading-relaxed">
                                    We believe in your privacy. Our applications are <strong>local-first</strong> and
                                    do not collect, store, or transmit your personal data to external servers.
                                    All data remains on your device.
                                </p>
                            </div>

                            {/* No Warranty */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-100 mb-4">
                                    4. No Warranty
                                </h2>
                                <p className="text-neutral-300 leading-relaxed">
                                    The software is provided "AS IS", without warranty of any kind, express or
                                    implied, including but not limited to the warranties of merchantability,
                                    fitness for a particular purpose and noninfringement.
                                </p>
                            </div>

                            {/* Support */}
                            <div>
                                <h2 className="text-2xl font-bold text-neutral-100 mb-4">
                                    5. Support & Community
                                </h2>
                                <p className="text-neutral-300 leading-relaxed">
                                    Community support is available via GitHub Issues on individual project
                                    repositories. We welcome bug reports, feature requests, and contributions
                                    from the community.
                                </p>
                            </div>

                            {/* Contact */}
                            <div className="pt-6 border-t border-neutral-700/50">
                                <h2 className="text-2xl font-bold text-neutral-100 mb-4">
                                    Questions?
                                </h2>
                                <p className="text-neutral-300 leading-relaxed mb-4">
                                    If you have any questions about these Terms of Service, please open
                                    an issue on our GitHub repository or contact us via our community channels.
                                </p>
                                <HStack spacing={4}>
                                    <Button
                                        as="a"
                                        href="https://github.com/xdev-asia-labs"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        colorScheme="primary"
                                        variant="solid"
                                    >
                                        GitHub Organization
                                    </Button>
                                    <Button
                                        onClick={scrollToTop}
                                        colorScheme="neutral"
                                        variant="outline"
                                        className="gap-2"
                                    >
                                        <ArrowLeftIcon className="w-4 h-4" />
                                        Back to Home
                                    </Button>
                                </HStack>
                            </div>
                        </VStack>
                    </Card>
                </VStack>
            </div>
        </section>
    );
}
