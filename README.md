# Apartment Rental Platform

A modern, full-featured apartment rental platform built with Next.js, TypeScript, Tailwind CSS, and Stripe integration.

## Features

### 🏠 Property Management
- Browse and search properties with advanced filters
- Detailed property pages with image galleries
- Property amenities and location information
- Real-time availability calendar

### 👤 User Authentication
- Secure authentication with NextAuth.js
- Google OAuth integration
- Role-based access control (Admin, Customer, Host)
- Protected routes and middleware

### 💳 Payment Processing
- Stripe integration for secure payments
- Payment intent creation and confirmation
- Webhook handling for payment status updates
- Support for multiple payment methods

### 📅 Booking System
- Interactive calendar for date selection
- Real-time availability checking
- Booking confirmation and management
- Guest and host communication

### 🎨 Modern Design
- Clean black and white theme
- Responsive design for all devices
- Smooth animations and transitions
- Accessible and user-friendly interface

### 🔧 Admin Dashboard
- Comprehensive property management
- Booking and revenue analytics
- User management system
- Real-time statistics and insights

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Icons**: Lucide React
- **Calendar**: Custom React components

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd apartment-rental
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Fill in the following variables:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/apartment_rental"
   
   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   
   # OAuth Providers (optional)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   
   # Stripe
   STRIPE_PUBLISHABLE_KEY="pk_test_your_publishable_key"
   STRIPE_SECRET_KEY="sk_test_your_secret_key"
   STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
   
   # App Configuration
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   └── stripe/       # Stripe payment endpoints
│   ├── auth/             # Authentication pages
│   ├── admin/            # Admin dashboard
│   ├── bookings/         # User bookings
│   ├── properties/       # Property listings
│   └── globals.css       # Global styles
├── components/           # Reusable components
│   ├── Navigation.tsx    # Main navigation
│   ├── PropertyCard.tsx  # Property display card
│   ├── PropertyBooking.tsx # Booking form
│   ├── BookingCalendar.tsx # Date picker
│   ├── PaymentForm.tsx   # Stripe payment form
│   └── ProtectedRoute.tsx # Route protection
├── lib/                  # Utility libraries
│   ├── prisma.ts         # Database client
│   ├── auth.ts           # Authentication config
│   └── stripe.ts         # Stripe configuration
└── middleware.ts         # Next.js middleware
```

## Key Features Implementation

### Authentication System
- NextAuth.js with multiple providers
- JWT-based sessions
- Role-based access control
- Protected routes and middleware

### Database Schema
- Users with roles (Admin, Customer, Host)
- Properties with detailed information
- Bookings with payment tracking
- Reviews and ratings system

### Payment Integration
- Stripe Elements for secure card input
- Payment intent creation
- Webhook handling
- Transaction status tracking

### Calendar System
- Custom date picker component
- Availability checking
- Blocked dates management
- Range selection

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- Ensure PostgreSQL database is accessible
- Set all required environment variables
- Configure Stripe webhooks for production
- Update CORS settings for your domain

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | Secret for JWT signing | Yes |
| `NEXTAUTH_URL` | Base URL for authentication | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | Yes |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID | No |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret | No |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@apartmentrental.com or create an issue in the repository.