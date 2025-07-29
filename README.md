# Platinum Real Estate Investment Advisory Website

A comprehensive real estate investment advisory platform built with modern web technologies, featuring lead capture integration, investment calculators, and CRM connectivity through Level Play Digital.

## Live Website
🌐 **[https://investor.platinumrealestate.com](https://investor.platinumrealestate.com)**

## Features

### Core Functionality
- **Professional Homepage** with hero section, services overview, and lead capture
- **6 Dedicated Service Pages** with detailed information and booking integration
- **Interactive Calculators** for Cash Flow analysis and Cap Rate calculations
- **Level Play Digital Integration** for lead capture and consultation booking
- **Cross-page Navigation** with smooth scrolling and contact section integration

### Technical Features
- **React 18** frontend with TypeScript
- **Express.js** backend with PostgreSQL database
- **Tailwind CSS** with shadcn/ui component library
- **Responsive Design** optimized for all devices
- **SEO Optimized** with proper meta tags and structure

### Business Integration
- **CRM Integration** with embedded Level Play Digital forms
- **Social Media Links** to Facebook, LinkedIn, and X (Twitter)
- **Professional Branding** with custom favicon and consistent styling
- **Legal Pages** including Privacy Policy and Terms of Service

## Architecture

### Frontend
- React 18 with TypeScript
- Wouter for lightweight routing
- TanStack Query for state management
- React Hook Form with Zod validation
- Tailwind CSS with shadcn/ui components

### Backend
- Node.js with Express.js
- PostgreSQL with Drizzle ORM
- Neon Database integration
- RESTful API endpoints

### Key Components
- Lead capture forms with validation
- Investment calculators (Cash Flow, Cap Rate)
- Service pages with booking integration
- Contact management system
- Responsive navigation with scroll-to-section functionality

## Services Offered

1. **Investor-Focused Property Sales** - Strategic listing and selling for investment properties
2. **1031 Exchange Advisory** - Tax-deferred exchange guidance and coordination
3. **Buyer Services for Investors** - Property acquisition and analysis support
4. **Off-Market Investor Sales** - Private transaction facilitation
5. **Portfolio Advisory & Strategy** - Comprehensive investment portfolio consulting
6. **Property Management** - Full-service management solutions

## Installation & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - Environment setting (development/production)

## Database Schema

The application uses PostgreSQL with three main tables:
- **Users** - Authentication and user management
- **Leads** - Property investor lead capture
- **Contacts** - Contact form submissions and inquiries

## Deployment

The website is deployed and live at **https://investor.platinumrealestate.com**

Built with 30+ years of Georgia real estate market expertise.

---

© 2024 Platinum Real Estate Investment Advisory. All rights reserved.