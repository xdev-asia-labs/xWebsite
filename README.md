# xdev.asia - Product Showcase

Professional macOS development tools showcase website. Built with React, Vite, Tailwind CSS v4, and x-ui component library.

## 🚀 Features

- **Product Showcase** - Display all xdev products with 3D effects
- **3D Card Effects** - Interactive tilt and hover animations
- **Glassmorphism Design** - Modern glass-effect UI
- **Dark Mode** - Default dark theme with light mode toggle
- **Terms of Service** - Complete ToS page
- **Blog Integration** - Links to blog and resources
- **TypeScript** - Full type safety
- **Responsive** - Mobile-first design

## 🎨 Products Featured

- **xKube** - Kubernetes Management
- **xInsight** - System Monitoring
- **xBrew** - Homebrew Manager
- **xExplain** - Code Explainer
- **x-ui** - Component Library

## 📦 Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling
- **TypeScript** - Type safety
- **x-ui** - UI component library (git submodule)

## 🛠 Setup

### Prerequisites

This project is part of the **xdev-tool-ecosystem** monorepo and uses the shared x-ui package from xKube.

### 1. Clone the ecosystem (if not already)

```bash
git clone --recursive https://github.com/xdev-asia-labs/xdev-tool-ecosystem.git
cd xdev-tool-ecosystem
```

### 2. Build x-ui (shared package)

```bash
cd xKube/packages/x-ui
pnpm install
pnpm build
cd ../../..
```

### 3. Install xdev-website dependencies

```bash
cd xdev-website
npm install
```

### 4. Run development server

```bash
npm run dev
```

Visit `http://localhost:3000`

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
xdev-tool-ecosystem/
├── xKube/
│   └── packages/
│       └── x-ui/              # Shared x-ui package
├── xdev-website/              # This project
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero.tsx
│   │   │   ├── ComponentsGallery.tsx
│   │   │   ├── DesignTokens.tsx
│   │   │   ├── InteractivePlayground.tsx
│   │   │   └── Footer.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css          # Tailwind v4 with @source to xKube/x-ui
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts         # Aliases to ../xKube/packages/x-ui
│   └── tsconfig.json          # Path mappings to ../xKube/packages/x-ui
```

## 🎨 Features Showcase

### Hero Section
- Animated gradient background
- Glassmorphism card
- Quick start code snippet
- CTA buttons

### Component Gallery
- 6 categories (Layout, Forms, Data Display, Feedback, Navigation, Overlay)
- Tabbed navigation
- Live component previews
- 30+ components

### Design Tokens
- Color palette (5 color schemes x 10 shades)
- Typography scale
- Spacing system
- Border radius scale
- Glassmorphism effects demo

### Interactive Playground
- Component selector
- Props configurator
- Live preview
- Generated code with copy-to-clipboard
- Import statements

### Footer
- Links to resources
- GitHub and NPM links
- Tech stack information

## 📄 License

MIT

## 🔗 Links

- [x-ui GitHub](https://github.com/xdev-asia-labs/x-ui)
- [x-ui NPM](https://www.npmjs.com/package/@xdev-asia/x-ui-react)
- [xdev.asia](https://xdev.asia)
