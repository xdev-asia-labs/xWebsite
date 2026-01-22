'use client';

import { Card, VStack, HStack, Badge } from '@xdev-asia/x-ui-react';
import { CodeIcon, HeartIcon, UsersIcon, ZapIcon } from 'lucide-react';

export default function AboutSection() {
    return (
        <section className="min-h-screen px-6 py-20 bg-gradient-to-b from-neutral-950 to-neutral-900">
            <div className="max-w-6xl mx-auto">
                <VStack spacing={12}>
                    {/* Header */}
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-5xl font-bold mb-6 text-neutral-100">
                            About xdev.asia
                        </h2>
                        <p className="text-xl text-neutral-400">
                            We build tools that developers love
                        </p>
                    </div>

                    {/* Mission Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                        <Card variant="glass" className="glass-card p-8">
                            <VStack spacing={4} align="start">
                                <div className="w-14 h-14 rounded-xl bg-primary-500/20 flex items-center justify-center">
                                    <HeartIcon className="w-7 h-7 text-primary-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-neutral-100">Our Mission</h3>
                                <p className="text-neutral-300 leading-relaxed">
                                    Create beautiful, powerful, and user-friendly development tools
                                    that enhance productivity and make developers' lives easier.
                                </p>
                            </VStack>
                        </Card>

                        <Card variant="glass" className="glass-card p-8">
                            <VStack spacing={4} align="start">
                                <div className="w-14 h-14 rounded-xl bg-secondary-500/20 flex items-center justify-center">
                                    <CodeIcon className="w-7 h-7 text-secondary-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-neutral-100">Technology Stack</h3>
                                <div className="flex flex-wrap gap-2">
                                    <Badge colorScheme="primary">Swift</Badge>
                                    <Badge colorScheme="primary">SwiftUI</Badge>
                                    <Badge colorScheme="secondary">React</Badge>
                                    <Badge colorScheme="secondary">TypeScript</Badge>
                                    <Badge colorScheme="success">Python</Badge>
                                    <Badge colorScheme="warning">FastAPI</Badge>
                                </div>
                            </VStack>
                        </Card>

                        <Card variant="glass" className="glass-card p-8">
                            <VStack spacing={4} align="start">
                                <div className="w-14 h-14 rounded-xl bg-success-500/20 flex items-center justify-center">
                                    <UsersIcon className="w-7 h-7 text-success-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-neutral-100">Open Source</h3>
                                <p className="text-neutral-300 leading-relaxed">
                                    All our projects are 100% open source. We believe in transparency,
                                    community collaboration, and giving back to the developer community.
                                </p>
                            </VStack>
                        </Card>

                        <Card variant="glass" className="glass-card p-8">
                            <VStack spacing={4} align="start">
                                <div className="w-14 h-14 rounded-xl bg-warning-500/20 flex items-center justify-center">
                                    <ZapIcon className="w-7 h-7 text-warning-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-neutral-100">Performance First</h3>
                                <p className="text-neutral-300 leading-relaxed">
                                    We prioritize performance and user experience in everything we build.
                                    Fast, responsive, and native macOS applications.
                                </p>
                            </VStack>
                        </Card>
                    </div>
                </VStack>
            </div>
        </section>
    );
}
