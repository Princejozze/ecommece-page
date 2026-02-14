# Marine Design & Smart IoT Commerce Platform

A full-stack ecommerce platform for marine engineering services and smart IoT products, built with Next.js 14, TypeScript, and Cloudflare Pages.

## Features

### Landing Page
- ✅ Animated hero section with marine theme
- ✅ Services showcase (vessel design, IoT solutions)
- ✅ Portfolio gallery with modal lightbox
- ✅ About section with company statistics
- ✅ Contact form with validation
- ✅ FAQ accordion
- ✅ Responsive navigation and footer

### Ecommerce
- ✅ Product browsing with category filtering
- ✅ Search functionality
- ✅ Product detail pages
- 🚧 Shopping cart (in progress)
- 🚧 Checkout flow
- 🚧 Order management

### Authentication
- ✅ User registration
- ✅ Login with NextAuth.js
- ✅ JWT-based sessions
- 🚧 User dashboard

### Admin Dashboard
- 🚧 Product management
- 🚧 Order management
- 🚧 User management
- 🚧 Analytics overview

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe (planned)
- **Hosting**: Cloudflare Pages

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository
```bash
cd mtui
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

Edit `.env` and add your database URL and other credentials.

4. Set up the database
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
mtui/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── shop/              # Ecommerce pages
│   └── admin/             # Admin dashboard (planned)
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── landing/          # Landing page sections
│   └── shop/             # Shop components
├── lib/                   # Utilities and configurations
│   ├── db.ts             # Prisma client
│   ├── utils.ts          # Helper functions
│   └── validations.ts    # Zod schemas
├── prisma/
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

## Database Schema

- **User**: Authentication and profile
- **Product**: Product catalog
- **Category**: Product categories
- **Order**: Customer orders
- **OrderItem**: Order line items
- **Coupon**: Discount codes
- **Message**: Customer messages
- **AdminLog**: Admin activity logs

## Deployment

### Cloudflare Pages

1. Build the project
```bash
npm run build
```

2. Deploy to Cloudflare Pages
```bash
npx wrangler pages deploy .next
```

See [deployment guide](./DEPLOYMENT.md) for detailed instructions.

## Development Status

- ✅ Landing page complete
- ✅ Authentication system complete
- ✅ Product browsing complete
- 🚧 Shopping cart in progress
- 🚧 Checkout flow in progress
- 🚧 Admin dashboard in progress
- 🚧 Payment integration pending

## License

MIT

## Support

For questions or support, contact: info@marinedesign.com
