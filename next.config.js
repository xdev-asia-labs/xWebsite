/** @type {import('next').NextConfig} */
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
    // Enable React strict mode
    reactStrictMode: true,

    // Webpack configuration for x-ui submodule (using --webpack flag)
    webpack: (config) => {
        config.resolve.alias = {
            ...config.resolve.alias,
            '@': path.resolve(__dirname, './'),
            '@xdev-asia/x-ui-react': path.resolve(__dirname, '../packages/x-ui/packages/react/src'),
            '@xdev-asia/x-ui-core': path.resolve(__dirname, '../packages/x-ui/packages/core/src'),
        };
        return config;
    },

    // Transpile x-ui packages
    transpilePackages: ['@xdev-asia/x-ui-react', '@xdev-asia/x-ui-core'],

    // Image optimization - use remotePatterns instead of domains
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'via.placeholder.com',
            },
        ],
    },
};

export default nextConfig;
