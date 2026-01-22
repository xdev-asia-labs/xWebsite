export interface Product {
    id: string;
    name: string;
    tagline: string;
    description: string;
    icon: string;
    color: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
    features: string[];
    links: {
        github: string;
        demo?: string;
        appStore?: string;
        npm?: string;
    };
    stats?: {
        stars?: number;
        downloads?: number;
    };
}

export const products: Product[] = [
    {
        id: 'xkube',
        name: 'xKube',
        tagline: 'Kubernetes Management',
        description: 'Multi-cluster Kubernetes management with beautiful UI. Import clusters, manage resources, and monitor your infrastructure.',
        icon: '⎈',
        color: 'primary',
        features: ['Multi-cluster', 'Resource Management', 'Dark Mode', 'YAML Editor'],
        links: {
            github: 'https://github.com/xdev-asia-labs/xKube',
        },
    },
    {
        id: 'xinsight',
        name: 'xInsight',
        tagline: 'System Monitoring',
        description: 'Comprehensive macOS system monitoring with real-time metrics, process management, and intelligent alerts.',
        icon: '📊',
        color: 'success',
        features: ['Real-time Metrics', 'Process Manager', 'Disk Cleanup', 'Alerts'],
        links: {
            github: 'https://github.com/xdev-asia-labs/xInsight',
        },
    },
    {
        id: 'xbrew',
        name: 'xBrew',
        tagline: 'Homebrew Manager',
        description: 'Beautiful Homebrew package manager for macOS. Manage packages, Brewfiles, and taps with ease.',
        icon: '🍺',
        color: 'warning',
        features: ['Package Management', 'Brewfile Support', 'Tap Manager', 'Pinning'],
        links: {
            github: 'https://github.com/xdev-asia-labs/xBrew',
            appStore: 'https://apps.apple.com/app/xbrew',
        },
    },
    {
        id: 'xexplain',
        name: 'xExplain',
        tagline: 'Code Explainer',
        description: 'AI-powered code explanation tool. Understand complex codebases with intelligent explanations.',
        icon: '💡',
        color: 'secondary',
        features: ['Multi-language', 'CLI Tool', 'AI-powered', 'Fast'],
        links: {
            github: 'https://github.com/xdev-asia-labs/xExplain',
        },
    },
    {
        id: 'x-ui',
        name: 'x-ui',
        tagline: 'Component Library',
        description: 'Modern React component library with glassmorphism design, dark mode, and TypeScript support.',
        icon: '🎨',
        color: 'primary',
        features: ['30+ Components', 'TypeScript', 'Glassmorphism', 'Accessible'],
        links: {
            github: 'https://github.com/xdev-asia-labs/x-ui',
            npm: 'https://www.npmjs.com/package/@xdev-asia/x-ui-react',
        },
    },
];
