# Cape Breton Auto-Radiator Co. Website

A production-ready Next.js website for Cape Breton Auto-Radiator Co. in Sydney, Nova Scotia.

## Features

- **Next.js 15** with App Router
- **React 19** with Server Components
- **Tailwind CSS** for styling
- **TypeScript** for type safety
- **Static Export** for easy deployment
- **Fully responsive** (mobile, tablet, desktop)
- **SEO optimized** with meta tags, Open Graph, canonical URLs
- **Accessibility** (WCAG compliant) with ARIA labels, skip links, semantic HTML
- **Working contact form** via mailto (no backend needed)
- **Scroll animations** with IntersectionObserver
- **Self-contained** — no external image dependencies

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production (static export)
npm run build
```

The static site will be output to the `dist/` folder.

## Deployment

### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Option 2: Netlify
```bash
npm run build
# Drag the dist/ folder to Netlify drop zone
```

### Option 3: Any Static Host
Upload the contents of `dist/` to your web server.

## Project Structure

```
app/
  layout.tsx          # Root layout with metadata
  page.tsx            # Home page (assembles all sections)
  globals.css         # Global styles + Tailwind directives
components/
  TopBar.tsx          # Contact bar (phone, email, hours)
  Navbar.tsx          # Sticky navigation with mobile menu
  Hero.tsx            # Full-screen hero section
  StatsBar.tsx        # Business statistics
  Services.tsx        # 6 service cards
  TrustBar.tsx        # BBB, Warranty, Same-Day badges
  About.tsx           # Company story + features
  Parts.tsx           # 8 parts categories
  Testimonials.tsx    # 3 customer reviews
  Contact.tsx         # Contact info + working form
  MapSection.tsx      # Embedded Google Maps
  Footer.tsx          # Full footer with links
  FloatingCTA.tsx     # Fixed call + directions buttons
```

## Contact Form

The form uses a `mailto:` approach that opens the user's email client with pre-filled details. No backend or external service is required.

To upgrade to a true backend form later, replace the `handleSubmit` function in `components/Contact.tsx` with a fetch call to your API endpoint (Formspree, Netlify Forms, etc.).

## Customization

- **Colors**: Edit `tailwind.config.ts` — primary, secondary, accent
- **Business info**: Edit components directly — phone, address, hours
- **Services**: Modify the `servicesList` array in `components/Services.tsx`
- **Testimonials**: Update the `reviews` array in `components/Testimonials.tsx`

## License

Built for Cape Breton Auto-Radiator Co. Ltd.
