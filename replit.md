# Real Estate Investor Website Rebuild with Go HighLevel CRM Integration

## Overview

This is a comprehensive real estate investment advisory website built with modern web technologies. The application serves high-net-worth property investors with a premium, interactive experience featuring lead capture integration, investment calculators, and CRM connectivity through Go HighLevel.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library
- **UI Components**: Comprehensive shadcn/ui component system with Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with hot module replacement

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **API**: RESTful endpoints for lead capture and contact management
- **Session Management**: Built-in Express session handling
- **Development**: Custom Vite integration for full-stack development

### Database Design
The application uses a PostgreSQL database with three main tables:
- **Users**: Basic user authentication (username/password)
- **Leads**: Property investor lead capture (first name, last name, phone, email)
- **Contacts**: Contact form submissions with service inquiries

## Key Components

### Interactive Features
- **Lead Capture Forms**: Property investor lead generation with validation
- **Investment Calculators**: ROI and 1031 exchange savings calculators
- **Contact Management**: Service inquiry forms with categorization
- **Smart Navigation**: Scroll-to-section navigation with intelligent Home button behavior
- **Scroll-to-Top Button**: Floating button with smooth animations and maroon theme styling
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### Page Structure
- **Homepage**: Hero section, services overview, calculators, lead capture
- **Navigation**: Clean scroll-to-section navigation with smart Home button
- **Service Sub-pages**: Complete set of 6 dedicated service pages with detailed information
- **Team**: Professional team showcase
- **Market Insights**: Real estate market data presentation
- **Contact**: Multi-purpose contact and consultation booking

### Component Architecture
- **UI Components**: Reusable shadcn/ui components (buttons, cards, forms, dialogs)
- **Layout Components**: Navigation, hero, sections, footer
- **Interactive Components**: Calculators, forms, animations
- **Form Handling**: React Hook Form with Zod schema validation

## Data Flow

### Lead Capture Flow
1. User fills out property investor lead form
2. Client-side validation using Zod schemas
3. Form data submitted to `/api/leads` endpoint
4. Server validates and stores lead in PostgreSQL
5. Success/error feedback via toast notifications

### Contact Form Flow
1. User submits contact form with service inquiry
2. Data validated against contact schema
3. Submission to `/api/contacts` endpoint
4. Database storage with service categorization
5. Confirmation feedback to user

### Calculator Flow
1. Real-time client-side calculations for ROI and 1031 exchanges
2. Instant results display without server requests
3. Form state management for calculator inputs

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React 18, React DOM, TypeScript support
- **Database**: Drizzle ORM, Neon Database connector, PostgreSQL
- **UI Framework**: Tailwind CSS, Radix UI primitives, shadcn/ui components
- **Form Handling**: React Hook Form, Zod validation, hookform resolvers
- **State Management**: TanStack Query for server state
- **Development**: Vite, ESBuild, TypeScript compiler

### CRM Integration Ready
- **Go HighLevel**: Prepared for embedded form integration
- **Lead Management**: Database schema supports CRM data sync
- **Contact Tracking**: Structured data for external CRM systems

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds React application to `dist/public`
- **Backend**: ESBuild compiles Express server to `dist/index.js`
- **Database**: Drizzle migrations handle schema changes
- **Static Assets**: Served through Express in production

### Environment Configuration
- **Development**: `npm run dev` - runs server with Vite middleware
- **Production**: `npm run build && npm start` - builds and serves optimized bundle
- **Database**: Environment variable `DATABASE_URL` for PostgreSQL connection

### Hosting Requirements
- Node.js runtime environment
- PostgreSQL database (configured for Neon Database)
- Environment variables for database connection
- Static file serving capability for React frontend

### Database Management
- **Schema**: Defined in `shared/schema.ts` with Drizzle ORM
- **Migrations**: Generated in `./migrations` directory
- **Deployment**: `npm run db:push` applies schema changes
- **Connection**: Uses connection pooling through Neon serverless driver

## Recent Changes

### Navigation System Improvements (January 2025)
- **Simplified Services Navigation**: Removed dropdown menu, Services button now scrolls to section
- **Smart Home Button**: Detects scroll position and scrolls to top when hero section is out of view
- **Service Sub-pages Access**: Users access detailed service pages through "Learn more" links in Services section
- **Clean Navigation Structure**: All navigation buttons use consistent scroll-to-section behavior
- **Mobile Navigation**: Consistent behavior across desktop and mobile interfaces
- **Scroll-to-Top Button**: Added floating button in bottom-right corner with ChevronUp icon, appears after 400px scroll
- **Cross-page Navigation Fix**: Fixed Services button to properly navigate and scroll when clicked from sub-pages
- **Complete Service Pages**: Created all 6 service sub-pages with professional layouts and CTA sections
- **URL Slug Generation**: Fixed double-dash issue in URL generation for clean, SEO-friendly URLs
- **Footer Optimization**: Removed Sub-pages column, moved all service links to Services section with direct navigation to sub-pages
- **Legal Pages**: Added comprehensive Privacy Policy and Terms of Service pages with proper navigation
- **Cross-page Footer Navigation**: Fixed Quick Links to properly navigate from sub-pages to homepage sections using Wouter routing
- **Founder Image Integration**: Replaced placeholder image with Luther Ragsdale's professional headshot with performance optimizations
- **Contact Section Styling**: Fixed Quick Calendar Booking border to match Office Hours section for visual consistency
- **Calculator Enhancement**: Replaced 1031 Exchange calculator with Cap Rate calculator featuring monthly/annual mode switching and automatic value conversion
- **Booking Integration**: Updated navigation and contact section buttons to redirect to Level Play Digital booking widget
- **Contact Section Consistency**: Fixed heading styling consistency across all contact section components
- **CRM Form Integration**: Replaced custom contact form with embedded Level Play Digital form for direct CRM integration
- **Form Optimization**: Implemented responsive iframe heights (384px mobile, 420px tablet, 480px desktop) and optimized heading positioning
- **Thank You Page**: Created comprehensive post-submission page at `/thank-you` with success confirmation, next steps, and direct action buttons
- **Professional 404 Page**: Created branded 404 error page with navigation options and popular page links for better user retention
- **Phone Number Update**: Updated all contact numbers to +1 (470) 740-9300 across contact, thank you, and 404 pages
- **Market Insights Navigation**: Updated "Book Your Strategy Session" button to scroll to contact section for direct form access
- **Mailing List Form Integration**: Replaced homepage lead capture with Level Play Digital "Real Estate Investor Mailing List" embedded form with wider container styling
- **Cash Flow Calculator**: Replaced ROI calculator with comprehensive Cash Flow calculator featuring vacancy rates, mortgage payments, and color-coded results
- **Service Image Update**: Replaced Portfolio Advisory service placeholder with professional real estate technology image on both services section and dedicated service page
- **Portfolio Advisory Booking**: Updated both buttons on Portfolio Advisory & Strategy page to redirect to Level Play Digital booking widget (vxe0N1NPwa6Fnc4fbDpO)
- **Button Contact Redirects**: Updated all service page buttons to redirect to homepage contact section (/#contact) for consistent lead capture behavior
- **Footer Menu Cleanup**: Removed "Property Alerts" item from Quick Links section in footer
- **Social Media Integration**: Added working links to footer social media icons - Facebook, LinkedIn, and X (Twitter) with proper external link handling
- **Service Page Header Buttons**: Updated all service page header section buttons to redirect to Level Play Digital booking widget (vxe0N1NPwa6Fnc4fbDpO) while maintaining CTA buttons for contact section scrolling
- **Favicon Integration**: Added Platinum Real Estate "P" logo as website favicon with proper HTML references and browser compatibility
- **Homepage Booking Integration**: Updated hero section "Book a Private Strategy Session" and market insights "Book Your Strategy Session" buttons to redirect to Level Play Digital booking widget
- **SEO Canonical URL**: Added canonical link tag pointing to https://investor.platinumrealestate.com/ to establish authoritative domain and improve search engine optimization
- **404 Status Code Configuration**: Implemented proper 404 HTTP status code responses for invalid routes while maintaining React client-side routing functionality
- **Google Analytics Integration**: Added Google Analytics 4 tracking with automatic page view tracking, route change detection, and event tracking for key user interactions (booking clicks, navigation)
- **WWW Redirect Implementation**: Added server-side middleware to redirect www.investor.platinumrealestate.com to canonical non-www domain with 301 status code
- **Canonical URL Optimization**: Confirmed canonical link tag properly set to https://investor.platinumrealestate.com/ for SEO authority consolidation
- **DNS Configuration**: Configured Cloudflare DNS with www subdomain pointing to investor.platinumrealestate.com for proper domain resolution
