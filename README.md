# CTI Platform - Cyber Threat Intelligence

A modern, production-ready web application designed for cyber threat intelligence (CTI) operations, enabling security analysts and SOC teams to manage incident reports, indicators of compromise (IOCs), threat feeds, and analytics.

## ✨ Features

- **Analytics Dashboard**: Comprehensive threat intelligence analytics with interactive charts
- **Incident Management**: Track and manage security incidents with status workflows
- **IOC Management**: Monitor and analyze indicators of compromise
- **Threat Feeds**: Real-time threat intelligence feed monitoring
- **Responsive Design**: Mobile-first approach with dark theme optimized for security operations
- **Production Ready**: Full TypeScript support, error boundaries, and performance optimizations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (compatible with TypeScript ^5)
- npm (pnpm not required, npm is preferred)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cti-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## 🏗️ Tech Stack

### Core
- **Framework**: Next.js 14.2.32 with App Router
- **Language**: TypeScript ^5
- **Styling**: Tailwind CSS ^4.1.9
- **UI Components**: Radix UI primitives

### Features
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Notifications**: Sonner for toast messages

### Development
- **Build Tool**: Next.js with PostCSS
- **Linting**: ESLint with Next.js configuration
- **Type Checking**: Strict TypeScript

## 📁 Project Structure

```
cti-app/
├── app/                          # Next.js App Router pages
│   ├── analytics/               # Analytics dashboard
│   ├── auth/                    # Authentication pages
│   ├── incident-reports/        # Incident management
│   ├── iocs/                   # IOC management
│   ├── threat-feeds/           # Threat feed monitoring
│   ├── layout.tsx              # Root layout with error boundary
│   └── page.tsx                # Home page
├── components/                  # Reusable UI components
│   ├── ui/                     # Base UI primitives
│   ├── error-boundary.tsx      # Error handling
│   ├── navigation.tsx          # Navigation components
│   └── theme-provider.tsx      # Theme management
├── lib/                        # Utility functions and configurations
│   ├── constants.ts            # Application constants
│   └── utils.ts               # Utility functions
├── types/                      # TypeScript type definitions
│   └── global.d.ts            # Global type definitions
├── hooks/                      # Custom React hooks
└── styles/                     # Global styles
```

## 🛡️ Security Features

- **Error Boundaries**: Comprehensive error handling and recovery
- **Security Headers**: CSP, frame options, and content type protection
- **Type Safety**: Full TypeScript coverage with strict mode
- **Input Validation**: Zod schemas for form validation
- **Environment Variables**: Secure configuration management

## 🎨 UI/UX Features

- **Dark Theme**: Optimized for security operations
- **Loading States**: Skeleton loaders for better perceived performance
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Built on Radix UI for WCAG compliance
- **Animations**: Smooth transitions with Framer Motion

## 📊 Analytics & Monitoring

- **Vercel Analytics**: Built-in performance monitoring
- **Error Tracking**: Production-ready error boundaries
- **Performance Optimization**: Code splitting and lazy loading
- **Bundle Analysis**: Webpack bundle analyzer support

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://your-api-domain.com
JWT_SECRET=your-jwt-secret
THREAT_FEED_API_KEY=your-threat-feed-api-key
```

### Next.js Configuration

The `next.config.mjs` includes:
- Performance optimizations
- Security headers
- Image optimization
- Bundle analysis support

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically with each push

### Other Platforms

The application builds to static assets and can be deployed on:
- AWS S3 + CloudFront
- Netlify
- Any Node.js hosting platform

## 🧪 Development

### Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

### Code Quality

- **TypeScript**: Strict mode enabled
- **ESLint**: Next.js recommended configuration
- **Prettier**: Code formatting (configure as needed)
- **Husky**: Git hooks (configure as needed)

## 📈 Performance

- **Lighthouse Score**: Optimized for performance, accessibility, and SEO
- **Bundle Size**: Optimized with dynamic imports and tree shaking
- **Caching**: Efficient caching strategies for static assets
- **Images**: Next.js Image optimization with WebP/AVIF support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with proper TypeScript types
4. Add tests if applicable
5. Run linting and type checking
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
- [Recharts](https://recharts.org/)
- [TypeScript](https://www.typescriptlang.org/)

## 🆘 Support

For support and questions:
- Check the documentation
- Open an issue on GitHub
- Contact the development team

---

Built with ❤️ for cybersecurity professionals# CTI-PLATFORM
