# Space-Noir Clothing Store Design Guidelines

## Design Approach
**Reference-Based Approach**: Draw inspiration from premium streetwear e-commerce sites (SSENSE, Kith, A-COLD-WALL) combined with dark, cinematic UI patterns. The aesthetic prioritizes atmosphere and mystery while maintaining clean, modern usability.

## Core Visual Identity

### Color Palette
- **Primary Black**: `#000000` (backgrounds, main canvas)
- **Pure White**: `#FFFFFF` (typography, borders, UI elements)
- **Subtle Gray**: `#2a2a2a` (secondary backgrounds, cards)
- **White Glow**: `rgba(255, 255, 255, 0.2)` (halos, highlights, hover states)

### Typography System
- **Headings**: Condensed uppercase font (Oswald via Google Fonts)
  - Hero: 48-72px, tracking-wide
  - Section titles: 32-48px
  - Product names: 16-20px uppercase
- **Body**: Clean sans-serif (Inter or Poppins via Google Fonts)
  - Body text: 14-16px
  - Captions: 12-14px
- **Hierarchy**: All headings uppercase, aggressive letter-spacing for premium feel

### Background Treatment
- **Starfield Effect**: Subtle animated or static star pattern across black canvas
- **Layering**: Content sits on transparent/semi-transparent panels over starfield
- **Depth**: Use subtle shadows and glows to create floating effect

### Component Styling
- **Buttons**: White outlined (2px border), transparent background
  - Hover: White glow effect, slight scale transform
  - Border-radius: 8-12px
- **Cards**: Thin white borders (1px), rounded corners (12px)
  - Product cards: Black/subtle gray background with white halo around images
- **Forms**: White outlined inputs, minimal padding, clean focus states
- **Icons**: White, line-based (Heroicons preferred)

### Product Image Treatment
- **Halo Effect**: White radial glow around product photos (box-shadow with white blur)
- **Centering**: Products always centered in frames against black/starfield
- **Hover**: Intensify glow, subtle scale increase (1.02-1.05x)

## Layout System

### Spacing Scale (Tailwind Units)
- **Micro**: 2, 4 (tight spacing, icon gaps)
- **Standard**: 6, 8, 12 (component padding, card spacing)
- **Macro**: 16, 20, 24, 32 (section padding, page margins)

### Grid Structure
- **Desktop**: 3-column product grids, 2-column content layouts
- **Tablet**: 2-column grids
- **Mobile**: Single column, full-width cards
- **Container**: max-w-7xl centered

## Page-Specific Guidelines

### Homepage
- **Hero Section**: Full-viewport height with starfield, centered headline + CTA
  - CTA button with blur backdrop, white outlined
- **Brand Intro**: Single paragraph, centered, max-w-2xl
- **Featured Products**: 3-4 card grid with prominent halos
- **Category Navigation**: Horizontal pill navigation (white outlined, uppercase)
- **Newsletter Footer**: Centered form with social icons row

### Collections/Shop Page
- **Filter Bar**: Sticky top position, horizontal layout, dropdown filters
- **Product Grid**: 3-col responsive grid, consistent card heights
- **Card Hover**: Reveal "ADD TO CART" button overlay with blur backdrop
- **Search**: Prominent search input with icon, white outlined

### Product Detail Page
- **Two-Column Layout**: 60/40 split (image/details)
- **Image Gallery**: Main image with thumbnail strip below, all with halos
- **Details Panel**: Title (uppercase, large), price, size selector (outlined pills), quantity stepper, prominent add-to-cart
- **Accordions**: Collapsible sections for description, care, sizing (white dividers)
- **Related Products**: 3-4 card carousel at bottom

### Cart & Checkout
- **Slide-in Drawer**: Fixed right panel, blur backdrop overlay
- **Cart Items**: Product thumbnail + details row layout
- **Checkout Flow**: Progress indicator (3 steps), single-column form layout
- **Payment Options**: Icon grid for Stripe/PayPal/Apple Pay

### About Page
- **Story Section**: Large uppercase paragraphs, dramatic spacing
- **Values Grid**: 3-column feature cards with icons
- **Imagery**: Black and white or desaturated photos with halos

### Contact Page
- **Split Layout**: Form (left 60%) + Info panel (right 40%)
- **FAQ**: Accordion list below form
- **Social Icons**: Horizontal row, outlined circles

## Component Library

### Navigation
- Fixed header, black background with subtle bottom border
- Logo (left), nav links (center), cart icon (right)
- Mobile: Hamburger menu with slide-in panel

### Product Cards
- Square aspect ratio product images
- White halo glow effect
- Product name (uppercase, 16px)
- Price (18px, bold)
- Hover state: Intensified glow + "QUICK ADD" button

### Forms
- White outlined inputs (1px border)
- Floating labels or placeholder text
- Focus: Thicker border (2px) with glow
- Error states: Red glow instead of white

### Modals/Overlays
- Centered panel with blur backdrop
- White outlined container
- Close icon (top-right)

## Images
- **Hero Image**: NOT recommended - use starfield background with typography focus instead
- **Product Images**: Required for all product cards and detail pages - white halo treatment essential
- **About Page**: 2-3 monochrome lifestyle/brand images with halo effect
- **Background**: Animated starfield texture across all pages (subtle, not distracting)

## Animations (Minimal Use)
- **Starfield**: Subtle twinkling or slow drift (CSS animation)
- **Hover Effects**: Scale transforms (1.02x), glow intensity changes (0.3s transitions)
- **Page Transitions**: Fade in content on load (0.5s)
- **NO**: Parallax scrolling, excessive scroll-triggered animations, auto-playing carousels

## Technical Requirements
- Fully responsive breakpoints (sm, md, lg, xl)
- Dynamic product loading from JSON data structure
- SEO optimization: semantic HTML, meta tags, structured data
- Performance: Lazy-load images, optimize starfield animation
- Accessibility: ARIA labels, keyboard navigation, sufficient contrast for white-on-black