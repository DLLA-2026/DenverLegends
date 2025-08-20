# Denver Local Legends Awards Website

## Overview

This is a full-stack web application for the Denver Local Legends Awards™ - "The People's Choice Awards for the Most Loved Local Businesses in the Mile High City." The application is built as a community-driven contest platform where Denver residents can nominate and vote for their favorite local, independently-owned businesses across multiple categories.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**January 20, 2025 - Major Category Update**:
- Completely restructured business categories from 14 specific categories to 8 broader categories
- Updated categories: Arts & Entertainment, Business & Innovation, Family & Community, Food & Drink, Home & Professional Services, Health & Beauty, Local Retail & Shopping, Outdoor & Lifestyle
- Updated both database schema and UI constants to reflect new category structure
- Cleaned up old category data from database (sponsors and analytics)
- Redesigned Available Category Sponsorships section with improved visual layout
- Simplified category system for better user experience and broader business inclusion

**January 11, 2025 - Home Page Header Background Issue (UNRESOLVED)**:
- Multiple attempts to change header background to #0F2654 failed
- Tried: CSS variables, inline styles, !important rules, gradient removal, custom CSS classes
- Current header shows #274F88 instead of requested #0F2654
- Issue may be related to complex CSS layering or Tailwind CSS conflicts
- User moved to alternative platform due to unresolved styling issue

**Major Branding Change (January 2025)**: Complete rebrand from "Sponsors" to "Partners" across entire platform:
- Navigation updated from /sponsors to /partners (both routes active)
- All content, headers, and buttons changed to Partner terminology
- API endpoints duplicated: /api/partners mirrors /api/partners functionality
- Maintains backward compatibility with existing sponsor routes
- Partnership tiers now: Founding Partner, Platinum Partner, Business Success Partner, Category Partner, etc.
- Speaking opportunities at gala pricing updated to $4,500 (previously $2,500)
- Gold Partner renamed to "Business Success Partner" for clearer value proposition

**2025 Campaign Timeline Updated**:
- Nominations Open: September 1 - September 18
- Finalists Selection: September 19 - September 24
- Voting Period: September 25 - October 9
- Winners Announced: Thursday, October 16th at Awards Gala

## System Architecture

The application follows a monorepo structure with a clear separation between client, server, and shared components:

- **Frontend**: React-based SPA using Vite as the build tool
- **Backend**: Express.js REST API server
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with shadcn/ui components
- **Type Safety**: Full TypeScript implementation across the stack

### Architecture Decision Rationale

The chosen architecture provides:
- **Monorepo Benefits**: Shared types and schemas between client/server reduce duplication and improve type safety
- **Modern React Stack**: Vite provides fast development and optimized production builds
- **Component System**: shadcn/ui offers consistent, accessible components with customizable styling
- **Database Performance**: PostgreSQL with Drizzle provides type-safe database operations and good performance

## Key Components

### Frontend Architecture
- **React Router**: Uses Wouter for lightweight client-side routing
- **State Management**: React Query for server state, React hooks for local state
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom brand colors and category-specific theming
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Express Server**: REST API with middleware for logging and error handling
- **Database Layer**: Drizzle ORM with connection pooling via Neon serverless
- **Storage Interface**: Abstracted storage layer for database operations
- **Route Organization**: Centralized route registration with clear API structure

### Database Schema
- **Users**: Email-based user system with newsletter opt-in
- **Businesses**: Categories, neighborhoods, claim codes, verification status
- **Nominations**: User nominations with approval workflow
- **Votes**: Daily voting limits per category with vote counting
- **Special Awards**: Separate voting system for special recognition categories
- **Sponsors**: Tiered sponsorship system with category associations
- **Campaign Settings**: Global application state and configuration

## Data Flow

1. **User Registration**: Email capture creates user accounts
2. **Business Nomination**: Users nominate businesses which require approval
3. **Voting Process**: Approved businesses can receive daily votes per category
4. **Leaderboards**: Real-time vote counting and ranking displays
5. **Business Claims**: Business owners can claim their listings with claim codes
6. **Admin Workflow**: Nomination approval and campaign phase management

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection
- **drizzle-orm**: Type-safe database operations
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI primitives
- **react-hook-form**: Form handling and validation
- **zod**: Runtime type validation
- **tailwindcss**: Utility-first CSS framework

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and IntelliSense
- **ESBuild**: Server-side bundling for production

### External Services
- **Neon Database**: Serverless PostgreSQL hosting
- **SendGrid**: Email delivery (configured but not implemented)
- **Stripe**: Payment processing (configured but not implemented)

## Deployment Strategy

### Development
- Vite dev server with HMR for frontend
- Node.js with tsx for backend development
- Database migrations via Drizzle Kit

### Production Build
- Frontend: Vite builds static assets to `dist/public`
- Backend: ESBuild bundles Node.js server to `dist/index.js`
- Database: Drizzle push for schema deployment

### Environment Configuration
- `DATABASE_URL`: Required PostgreSQL connection string
- Development/production environment detection
- Replit-specific tooling and error overlays in development

The application is designed to be deployed on platforms like Replit, with the backend serving both API routes and static frontend assets in production.