# StackShop App

A modern, full-stack React application built with TanStack Start, showcasing server-side rendering, type-safe routing, and modern web development practices.

## 📋 Project Overview

StackShop App is a demonstration project that leverages the power of TanStack Start to create a high-performance web application. It features a products catalog system with file-based routing, server functions, and SSR capabilities. The application demonstrates various rendering strategies including full SSR, data-only SSR, SPA mode, and API routes.

### Key Features

- 🚀 **Server-Side Rendering (SSR)** - Multiple SSR strategies for optimal performance
- 🔄 **Server Functions** - Type-safe server-side code execution
- 🛣️ **File-Based Routing** - Intuitive route management with TanStack Router
- 🎨 **Modern UI** - Styled with Tailwind CSS v4
- 🔒 **Type Safety** - End-to-end TypeScript support
- ⚡ **Fast Development** - Powered by Vite
- 🧪 **Testing Ready** - Configured with Vitest
- 📱 **Progressive Web App** - Includes manifest.json for PWA capabilities

## 🛠️ Tech Stack

### Core Framework & Libraries

- **[React 19.2.0](https://react.dev/)** - UI library with latest features
- **[TanStack Start 1.132.0](https://tanstack.com/start)** - Full-stack React framework
- **[TanStack Router 1.132.0](https://tanstack.com/router)** - Type-safe routing solution
- **[TypeScript 5.7.2](https://www.typescriptlang.org/)** - Static type checking

### Build Tools & Development

- **[Vite 7.1.7](https://vitejs.dev/)** - Next-generation build tool
- **[Nitro](https://nitro.unjs.io/)** - Server engine for deployment
- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)** - React Fast Refresh support
- **[@tanstack/router-plugin](https://tanstack.com/router)** - Automatic route generation

### Styling

- **[Tailwind CSS 4.0.6](https://tailwindcss.com/)** - Utility-first CSS framework
- **[@tailwindcss/vite](https://tailwindcss.com/)** - Vite integration for Tailwind

### Icons & UI Components

- **[Lucide React 0.561.0](https://lucide.dev/)** - Beautiful icon library

### Testing

- **[Vitest 3.0.5](https://vitest.dev/)** - Fast unit testing framework
- **[@testing-library/react 16.2.0](https://testing-library.com/)** - React component testing utilities
- **[jsdom 27.0.0](https://github.com/jsdom/jsdom)** - DOM implementation for testing

### Code Quality

- **[ESLint](https://eslint.org/)** - JavaScript/TypeScript linting
- **[@tanstack/eslint-config](https://tanstack.com/config)** - TanStack ESLint configuration
- **[Prettier 3.5.3](https://prettier.io/)** - Code formatting

### Developer Tools

- **[@tanstack/react-devtools](https://tanstack.com/devtools)** - React DevTools integration
- **[@tanstack/router-devtools](https://tanstack.com/router)** - Router debugging tools

### Performance Monitoring

- **[web-vitals 5.1.0](https://github.com/GoogleChrome/web-vitals)** - Core Web Vitals tracking

## 📁 Project Structure

```
stackshop-app/
├── public/                  # Static assets
│   ├── manifest.json       # PWA manifest
│   └── robots.txt          # Robots configuration
├── src/
│   ├── components/         # Reusable React components
│   │   └── Header.tsx      # Application header
│   ├── data/               # Data sources and mock data
│   │   └── demo.punk-songs.ts
│   ├── routes/             # File-based route definitions
│   │   ├── __root.tsx      # Root route layout
│   │   ├── index.tsx       # Home page
│   │   ├── demo/           # Demo routes
│   │   │   ├── api.names.ts              # API route example
│   │   │   ├── start.api-request.tsx     # API request demo
│   │   │   ├── start.server-funcs.tsx    # Server functions demo
│   │   │   ├── start.ssr.data-only.tsx   # Data-only SSR demo
│   │   │   ├── start.ssr.full-ssr.tsx    # Full SSR demo
│   │   │   ├── start.ssr.index.tsx       # SSR index
│   │   │   └── start.ssr.spa-mode.tsx    # SPA mode demo
│   │   └── products/       # Product routes
│   │       ├── $id.tsx     # Dynamic product page
│   │       └── index.tsx   # Products listing
│   ├── router.tsx          # Router configuration
│   ├── routeTree.gen.ts    # Auto-generated route tree
│   └── styles.css          # Global styles
├── eslint.config.js        # ESLint configuration
├── package.json            # Dependencies and scripts
├── prettier.config.js      # Prettier configuration
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 18 or higher recommended)
- **npm** or **yarn** or **pnpm**

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd stackshop-app
```

2. Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building For Production

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 📜 Available Scripts

| Script            | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start development server on port 3000 |
| `npm run build`   | Build for production                  |
| `npm run preview` | Preview production build              |
| `npm run test`    | Run test suite                        |
| `npm run lint`    | Lint code with ESLint                 |
| `npm run format`  | Format code with Prettier             |
| `npm run check`   | Format and fix linting issues         |

## 🧪 Testing

This project uses [Vitest](https://vitest.dev/) for unit testing with React Testing Library integration.

Run tests:

```bash
npm run test
```

## 🎨 Styling

The project uses [Tailwind CSS v4](https://tailwindcss.com/) for styling, providing:

- Utility-first CSS approach
- Modern design system
- Responsive design out of the box
- Vite integration for optimal performance

## 🛣️ Routing

This project uses [TanStack Router](https://tanstack.com/router) with file-based routing. Routes are automatically generated from files in the `src/routes` directory.

### Adding A Route

To add a new route to your application, just add a new file in the `./src/routes` directory. TanStack will automatically generate the route configuration for you.

### Adding Links

Use the `Link` component for SPA navigation:

```tsx
import { Link } from '@tanstack/react-router';

<Link to="/about">About</Link>;
```

More information: [Link documentation](https://tanstack.com/router/v1/docs/framework/react/api/router/linkComponent)

### Using A Layout

The layout is located in [src/routes/\_\_root.tsx](src/routes/__root.tsx). Content added to the root route appears in all routes. Use the `<Outlet />` component to render route content.

Example layout with header:

```tsx
import { Outlet, createRootRoute } from '@tanstack/react-router';

export const Route = createRootRoute({
  component: () => (
    <>
      <header>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Outlet />
    </>
  ),
});
```

More information: [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts)

## 📊 Data Fetching

### Route Loaders

Use the built-in `loader` functionality to fetch data before route rendering:

```tsx
const peopleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/people',
  loader: async () => {
    const response = await fetch('https://swapi.dev/api/people');
    return response.json();
  },
  component: () => {
    const data = peopleRoute.useLoaderData();
    return (
      <ul>
        {data.results.map((person) => (
          <li key={person.name}>{person.name}</li>
        ))}
      </ul>
    );
  },
});
```

More information: [Loader documentation](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#loader-parameters)

### Server Functions

TanStack Start provides type-safe server functions. Check the demo routes in [src/routes/demo/](src/routes/demo/) for examples:

- API routes: [api.names.ts](src/routes/demo/api.names.ts)
- Server functions: [start.server-funcs.tsx](src/routes/demo/start.server-funcs.tsx)
- SSR strategies: Various examples in the demo folder

## 🏗️ SSR Strategies

The project demonstrates multiple rendering strategies:

1. **Full SSR** - Complete server-side rendering
2. **Data-only SSR** - Server-side data fetching with client rendering
3. **SPA Mode** - Client-side only rendering
4. **Streaming** - Progressive rendering with React Suspense

Examples available in [src/routes/demo/start.ssr/](src/routes/demo/)

## 🔧 Configuration Files

### TypeScript Configuration ([tsconfig.json](tsconfig.json))

TypeScript compiler options and path mappings.

### Vite Configuration ([vite.config.ts](vite.config.ts))

Build tool configuration including plugins and dev server settings.

### ESLint Configuration ([eslint.config.js](eslint.config.js))

Code linting rules using TanStack's ESLint config.

### Prettier Configuration ([prettier.config.js](prettier.config.js))

Code formatting rules for consistent style.

## 🚢 Deployment

The application can be deployed to any platform that supports Node.js or edge runtimes:

- **Vercel** - Optimal for TanStack Start applications
- **Netlify** - Full support with edge functions
- **AWS Lambda** - Using Nitro server engine
- **Cloudflare Workers** - Edge deployment
- **Docker** - Containerized deployment

Build for production:

```bash
npm run build
```

The output will be in the `.output` or `dist` directory depending on your build configuration.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Code Quality Standards

- Write tests for new features
- Follow ESLint and Prettier configurations
- Maintain type safety with TypeScript
- Document complex logic with comments
- Keep components small and focused

Run quality checks:

```bash
npm run check
```

## 📚 Resources & Documentation

- [TanStack Start Documentation](https://tanstack.com/start)
- [TanStack Router Documentation](https://tanstack.com/router)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [TanStack Store Documentation](https://tanstack.com/store/latest)

## 🗂️ Demo Files

Files prefixed with `demo` in [src/routes/demo/](src/routes/demo/) can be safely deleted. They provide examples and starting points for exploring TanStack Start features including:

- Server functions
- API routes
- SSR strategies (full SSR, data-only, SPA mode)
- Streaming and progressive rendering

## 📄 License

This project is private and not currently licensed for public use.

## 🙏 Acknowledgments

- Built with [TanStack Start](https://tanstack.com/start)
- Powered by [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)

---

**Note:** This is a demonstration project showcasing TanStack Start capabilities. For production use, ensure proper security configurations, error handling, and monitoring are in place.
