# LinguaMed - Language Learning & Medication Tracker

## Overview

LinguaMed is a mobile-first Progressive Web App (PWA) that combines Spanish language learning with medication schedule tracking. The app helps users learn medical Spanish vocabulary while managing their medication reminders and schedules. It features a modern, responsive interface built with React and Tailwind CSS, providing both educational content and healthcare management tools in a unified platform.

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
The application uses PostgreSQL as the primary database with several key entities:
- **Users**: User account management and authentication
- **Medications**: Medication information, dosage, frequency, and scheduling
- **Medication Logs**: Tracking of taken, missed, or skipped medication doses
- **Vocabulary Words**: Spanish-English medical vocabulary with pronunciation and difficulty levels
- **Learning Progress**: User progress tracking for vocabulary mastery and lesson completion
- **Study Sessions**: Recording of learning activities and time spent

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