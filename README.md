# TheNexusStore

A modern e-commerce application built with Angular 21, featuring a clean product catalog, favorites management, and admin functionality. The application showcases contemporary web development practices with Angular's latest features including standalone components, signals, and modern routing.

## 🚀 Features

### Core Functionality
- **Product Catalog**: Browse products across multiple categories (electronics, wearables, home, accessories, audio, bags, outdoors, stationery)
- **Product Details**: Detailed product pages with images, descriptions, pricing, and stock status
- **Favorites System**: Add/remove products from favorites with persistent storage
- **Category Filtering**: Filter products by category with dynamic routing
- **Search Functionality**: Search products by name or description
- **Responsive Design**: Mobile-first design that works across all devices
- **Admin Panel**: Protected admin interface for product management

### Technical Features
- **Modern Angular**: Built with Angular 21 using standalone components
- **State Management**: NgRx Signals for reactive state management
- **Material Design**: Angular Material components for consistent UI
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **View Transitions**: Smooth page transitions and animations
- **Route Guards**: Protected routes with authentication
- **Lazy Loading**: Code splitting for optimal performance
- **Hot Toast**: User-friendly notifications

## 🛠️ Technology Stack

- **Framework**: Angular 21.0.0
- **State Management**: @ngrx/signals 20.1.0
- **UI Components**: Angular Material 21.0.3
- **Styling**: Tailwind CSS 4.1.18
- **Testing**: Vitest 4.0.8
- **Build Tool**: Angular CLI 21.0.3
- **Package Manager**: npm 10.9.3

## 📁 Project Structure

```
src/app/
├── components/          # Reusable UI components
│   ├── back-button/     # Navigation back button
│   ├── favorite-button/ # Add/remove favorites
│   ├── product-card/    # Product display card
│   └── search-input/    # Search functionality
├── data/               # Static data and mock data
│   └── products.data.ts # Product catalog data
├── guards/             # Route protection
│   └── admin.guard.ts  # Admin route guard
├── layout/             # Layout components
│   ├── header/         # Main navigation header
│   ├── footer/         # Site footer
│   └── header-actions/ # Header action buttons
├── models/             # TypeScript interfaces
│   └── products.ts     # Product model definition
├── pages/              # Route components
│   ├── admin/          # Admin management page
│   ├── favourites/     # Favorites listing page
│   ├── product-details/# Individual product page
│   └── products-grid/  # Product catalog grid
├── services/           # Business logic services
│   └── toaster.ts      # Notification service
└── store/              # State management
    └── store.ts        # Global application store
```

## 🚦 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm (version 10 or higher)
- Angular CLI (version 21 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd the-nexus-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200/`

### Development Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run unit tests |
| `npm run watch` | Build in watch mode |
| `ng generate component <name>` | Generate new component |
| `ng generate service <name>` | Generate new service |

## 🧭 Application Routes

- `/` - Redirects to all products
- `/products/all` - All products grid
- `/products/:category` - Category-filtered products
- `/product/:productId` - Individual product details
- `/favorites` - User's favorite products
- `/admin` - Admin panel (protected route)

## 🎨 Styling and Theming

The application uses a combination of:
- **Tailwind CSS** for utility-first styling
- **Angular Material** for consistent component design
- **Custom SCSS** for specific component styles
- **Responsive breakpoints** for mobile-first design

### Color Scheme
- Primary: Gray-900 (#111827)
- Success: Emerald-600 (#059669)
- Error: Red (#e71d34)
- Background: White/Gray-100

## 🔧 Configuration Files

- `angular.json` - Angular CLI configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts
- `.postcssrc.json` - PostCSS configuration for Tailwind
- `.editorconfig` - Code formatting rules

## 🧪 Testing

The project uses Vitest for unit testing:

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🏗️ Building for Production

```bash
# Build the application
npm run build

# The build artifacts will be stored in the `dist/` directory
```

## 🔒 Admin Access

The admin panel is protected by a route guard. Access requires proper authentication (implementation depends on your authentication strategy).

## 📱 Progressive Web App Features

- Responsive design for all screen sizes
- Fast loading with lazy-loaded routes
- Optimized images with proper loading strategies
- Modern browser features support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 🆘 Support

For support and questions:
- Check the [Angular CLI Documentation](https://angular.dev/tools/cli)
- Review [Angular Material Documentation](https://material.angular.io/)
- Consult [Tailwind CSS Documentation](https://tailwindcss.com/docs)
