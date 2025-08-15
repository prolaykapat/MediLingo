# InventoryMS - Modern Inventory Management System

## Overview

InventoryMS is a comprehensive, professional web-based inventory management system designed for business operations. This project was successfully transformed from a language learning + medication tracking PWA into a complete business inventory management solution. The application features a modern, responsive interface with sidebar navigation, comprehensive dashboards for sales, purchases, inventory tracking, reporting, and settings management. Built with React and Tailwind CSS, it provides a complete business solution for managing products, orders, vendors, customers, and generating insightful reports.

## Project Status
- **COMPLETED**: Full transformation to Inventory Management System
- **OPERATIONAL**: All features working including action buttons, forms, and notifications
- **RESOLVED**: All TypeScript LSP errors and syntax issues fixed
- **DEPLOYED**: Running successfully on port 5000 with all API endpoints functional

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application uses a modern React-based Single Page Application (SPA) architecture:
- **Framework**: React 18 with TypeScript for type safety and better developer experience
- **Styling**: Tailwind CSS with shadcn/ui components for consistent, modern UI design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Mobile-First Design**: Progressive Web App with service worker for offline functionality

### Backend Architecture  
The backend follows a REST API pattern:
- **Runtime**: Node.js with Express.js server framework
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless database for scalable cloud hosting
- **API Design**: RESTful endpoints with JSON request/response format
- **Development**: Hot module replacement via Vite for fast development cycles

### Data Storage Solutions
The application uses PostgreSQL as the primary database with comprehensive business entities:
- **Users**: User account management with role-based access (admin, manager, staff)
- **Products**: Complete product catalog with SKU, pricing, stock levels, and reorder points
- **Categories**: Product categorization system for organization and reporting
- **Vendors**: Vendor management with contact information and purchase order tracking
- **Customers**: Customer database with contact details and sales order history
- **Sales Orders**: Complete sales order lifecycle from pending to delivered
- **Purchase Orders**: Purchase order management from vendors with status tracking
- **Stock Movements**: Comprehensive inventory movement tracking for auditing

### Authentication and Authorization
Currently implements a simplified authentication system:
- **User Management**: Basic user entity with default user for demo purposes
- **Session Handling**: Uses connect-pg-simple for PostgreSQL session storage
- **Extensible Design**: Architecture supports future integration of full authentication providers

## External Dependencies

### Database and Backend Services
- **Neon Database**: Serverless PostgreSQL hosting for scalable data storage
- **Drizzle Kit**: Database migration and schema management tools

### Frontend Libraries and Frameworks
- **React Ecosystem**: Core React 18 with TypeScript support
- **Radix UI**: Accessible, unstyled component primitives for building design system
- **TanStack Query**: Server state management with caching and synchronization
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Wouter**: Minimalist routing library for single page applications

### Development and Build Tools
- **Vite**: Fast build tool and development server with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **TypeScript**: Static type checking and enhanced developer experience

### Progressive Web App Features
- **Service Worker**: Offline functionality and caching strategies
- **Web App Manifest**: Native app-like installation and appearance
- **Responsive Design**: Mobile-first approach with touch-friendly interactions

### Form and Validation
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: Runtime type validation for forms and API responses
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

### UI and User Experience
- **Lucide React**: Consistent icon library for interface elements
- **Class Variance Authority**: Utility for managing component variants
- **Date-fns**: Date manipulation and formatting utilities
- **Embla Carousel**: Touch-friendly carousel components