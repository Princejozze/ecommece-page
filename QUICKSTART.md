# Marine Design & Smart IoT Commerce Platform

## Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env` file:
```bash
# Copy example file
cp .env.example .env
```

For local development, you can use a local PostgreSQL or a free tier from Neon/Supabase:
```
DATABASE_URL="postgresql://user:password@localhost:5432/marine_db"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Initialize Database
```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push

# Seed with sample data
npx prisma db seed
```

### 4. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 5. Login as Admin
- Email: `admin@marinedesign.com`
- Password: `admin123`
- Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

## What's Included

### ✅ Completed Features

**Landing Page**
- Animated hero section with marine theme
- Services showcase
- Portfolio gallery with modal
- About section with statistics
- Contact form
- FAQ accordion
- Responsive navigation and footer

**Authentication**
- User registration
- Login with NextAuth.js
- JWT sessions
- Role-based access (USER, ADMIN)

**Shop**
- Product browsing
- Category filtering
- Search functionality
- Product cards with "Add to Cart"

**Admin Dashboard**
- Overview page with stats cards
- Navigation to management sections
- Protected routes (admin only)

**Database**
- Complete Prisma schema
- 8 models (User, Product, Category, Order, etc.)
- Sample seed data

**API Endpoints**
- `/api/auth/register` - User registration
- `/api/auth/[...nextauth]` - Authentication
- `/api/products` - List products (with filters)
- `/api/products/[id]` - Single product
- `/api/categories` - List categories

### 🚧 In Progress / To Be Completed

- Shopping cart functionality
- Checkout flow
- Payment integration (Stripe)
- Order management
- Product detail pages
- User dashboard
- Admin product management
- Admin order management
- Email notifications
- Image upload to Cloudflare R2

## Project Structure

```
mtui/
├── app/
│   ├── api/              # API routes
│   ├── auth/             # Login/Register pages
│   ├── shop/             # Shop pages
│   ├── admin/            # Admin dashboard
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # Reusable UI (Button, Input, Card, Modal)
│   ├── landing/          # Landing sections
│   ├── shop/             # Shop components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   ├── db.ts             # Prisma client
│   ├── utils.ts          # Utilities
│   └── validations.ts    # Zod schemas
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed script
└── types/
    └── next-auth.d.ts    # TypeScript declarations
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma Studio (database GUI)
npx prisma db seed   # Seed database
```

## Next Steps

1. **Set up a database**: Use Neon, Supabase, or local PostgreSQL
2. **Customize branding**: Update company name, colors, logo
3. **Add products**: Use admin dashboard or Prisma Studio
4. **Configure payments**: Set up Stripe account
5. **Deploy**: Follow DEPLOYMENT.md guide

## Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) - Cloudflare Pages deployment guide
- [SECURITY.md](./SECURITY.md) - Security checklist
- [README.md](./README.md) - Full project documentation

## Support

For issues or questions:
- Check the documentation files
- Review the code comments
- Consult Next.js, Prisma, and Cloudflare docs

## License

MIT
