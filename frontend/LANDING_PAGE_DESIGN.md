# ReachNova Landing Page - Design Specification

**Document Version**: 1.0  
**Last Updated**: 2026-07-28  
**Design System**: Modern Premium Minimal (Apple + Stripe + Notion Inspired)

---

## Table of Contents
1. [Design System Overview](#design-system-overview)
2. [Component Hierarchy](#component-hierarchy)
3. [Detailed Section Specifications](#detailed-section-specifications)
4. [Icon Recommendations](#icon-recommendations)
5. [Animation Guidelines](#animation-guidelines)
6. [Responsive Breakpoints](#responsive-breakpoints)
7. [Accessibility Standards](#accessibility-standards)

---

## Design System Overview

### Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| **Primary Blue** | #2563EB | CTAs, Links, Primary accents |
| **Secondary Green** | #22C55E | Success, Positive actions, Impact indicators |
| **Accent Amber** | #F59E0B | Highlights, Important info |
| **Background** | #F8FAFC | Main page background |
| **Dark Navy** | #0F172A | Headings, Dark text |
| **White** | #FFFFFF | Cards, Light backgrounds |
| **Gray 100** | #F3F4F6 | Subtle backgrounds |
| **Gray 400** | #9CA3AF | Secondary text |
| **Gray 600** | #4B5563 | Body text |
| **Gray 900** | #111827 | Dark body text |

### Typography

```
Font Family: Inter (fallback: -apple-system, BlinkMacSystemFont, "Segoe UI")

Heading Sizes:
- H1: 56px / 67px (Desktop), 40px / 48px (Tablet), 32px / 40px (Mobile)
  Weight: 700 (Bold), Letter-spacing: -1.5px
  
- H2: 44px / 54px (Desktop), 32px / 40px (Tablet), 28px / 36px (Mobile)
  Weight: 700 (Bold), Letter-spacing: -1px
  
- H3: 32px / 40px (Desktop), 24px / 32px (Tablet), 20px / 28px (Mobile)
  Weight: 600 (Semi-Bold), Letter-spacing: -0.5px
  
- H4: 24px / 32px (Desktop), 20px / 28px (Tablet)
  Weight: 600 (Semi-Bold)

Body Sizes:
- Large: 18px / 28px Weight: 400 (Regular)
- Regular: 16px / 24px Weight: 400 (Regular)
- Small: 14px / 21px Weight: 400 (Regular)

Button Text: 16px Weight: 600 (Semi-Bold)
```

### Spacing Scale

```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
3xl: 64px
4xl: 80px
5xl: 96px
```

### Border Radius

```
sm: 4px
md: 8px
lg: 12px
xl: 16px
2xl: 24px
full: 9999px
```

### Shadows

```
Card Shadow: 0 2px 8px rgba(15, 23, 42, 0.08)
Hover Shadow: 0 8px 24px rgba(15, 23, 42, 0.12)
Deep Shadow: 0 20px 48px rgba(15, 23, 42, 0.15)
Glassmorphism: 0 8px 32px rgba(31, 41, 55, 0.1)
```

---

## Component Hierarchy

```
<LandingPage>
  ├── <Navbar />
  ├── <Hero />
  ├── <TrustedBy />
  ├── <FeaturedCampaigns />
  ├── <Categories />
  ├── <HowItWorks />
  ├── <AIFeatures />
  ├── <Statistics />
  ├── <Testimonials />
  ├── <CTABanner />
  └── <Footer />
```

---

## Detailed Section Specifications

---

# Section 1: Navbar Component

## Purpose
Persistent top navigation providing quick access to main sections and authentication CTAs.

## Layout
- Fixed positioned at top (z-index: 50)
- Horizontal bar spanning full width
- Maximum content width: 1280px (centered with padding)

## Structure

### Desktop Layout (>1024px)
```
[Logo] [Nav Links] [Auth Buttons] [Get Started Button]
└─ 60px height total
```

### Tablet Layout (768px - 1024px)
```
[Logo] [Nav Links] [Auth Buttons]
└─ 56px height
```

### Mobile Layout (<768px)
```
[Logo] [Menu Icon]
└─ 56px height
- Hamburger menu slides in navigation
```

## Components

### Logo
- **Size**: 32px x 32px (icon) + logo text
- **Typography**: 18px Bold Navy (#0F172A)
- **Spacing**: Left padding 24px (desktop), 16px (mobile)
- **Colors**: Icon: Primary Blue (#2563EB), Text: Dark Navy
- **Alignment**: Left, vertically centered

### Navigation Links
- **Desktop**: Home, Campaigns, About, Contact
- **Typography**: 16px Regular, Gray 600 (#4B5563)
- **Spacing Between Links**: 32px
- **Hover State**: 
  - Color change to Primary Blue
  - Smooth transition (200ms)
  - Underline appear (2px, Primary Blue)
  - Underline animation from left to right
- **Active State**: 
  - Color: Primary Blue
  - Underline: 2px solid Primary Blue
- **Vertical Centering**: Yes

### Auth Section (Desktop)
- **Login Button**:
  - Background: Transparent
  - Text: 16px Semi-Bold, Primary Blue
  - Border: 1px solid Gray 200 (#E5E7EB)
  - Padding: 8px 16px
  - Border Radius: md (8px)
  - Hover: Background Gray 50 (#F9FAFB)
  - Transition: 150ms

- **Register Button**:
  - Background: Transparent
  - Text: 16px Semi-Bold, Primary Blue
  - Border: 1px solid Gray 200
  - Padding: 8px 16px
  - Border Radius: md
  - Hover: Background Gray 50
  - Transition: 150ms

- **Get Started Button (Primary CTA)**:
  - Background: Primary Blue (#2563EB)
  - Text: 16px Semi-Bold, White
  - Padding: 10px 20px
  - Border Radius: lg (12px)
  - Hover: 
    - Background: #1D4ED8 (darker blue)
    - Shadow: 0 8px 24px rgba(37, 99, 235, 0.3)
  - Transition: 150ms
  - Icon: Arrow Right (4px from text)

### Mobile Menu (Hamburger)
- **Icon**: Menu/Hamburger (Lucide React: Menu or AlignJustify)
- **Size**: 24px x 24px
- **Color**: Dark Navy
- **Trigger**: Opens fullscreen mobile navigation

### Mobile Navigation (When Open)
- **Overlay**: Full screen, Dark Navy with 95% opacity
- **Menu Items**: Vertical stack, 48px height each
- **Typography**: 18px Semi-Bold, White
- **Spacing**: 24px left/right padding
- **Auth Buttons**: Below nav links, full width
- **Close Button**: X icon, top right, 24px

## Styling Properties

### Container
- **Background**: White with slight backdrop blur when scrolled
- **Border Bottom**: 1px solid Gray 100 when scrolled (2px shadow)
- **Transition**: Smooth shadow/border transition on scroll

### Responsive Behavior
- **Desktop**: Full horizontal layout
- **Tablet**: Hide "Contact" link, keep Get Started visible
- **Mobile**: Hamburger menu, full-screen overlay navigation

## Animations
- Logo: Scale 1.05 on hover (150ms ease-out)
- Links: Underline slide animation on hover (200ms ease-out)
- Buttons: Scale 0.98 on click (100ms), then back to 1
- Mobile Menu: Slide in from right (300ms ease-out)

## Spacing
- **Horizontal Padding**: 24px (desktop), 16px (mobile)
- **Vertical Padding**: 16px (top/bottom)
- **Gap Between Logo & Links**: 48px
- **Gap Between Auth Buttons**: 12px
- **Get Started Margin Left**: 24px

## Icons
- **Logo Icon**: Custom ReachNova icon (gradient blue-green)
- **Menu Icon**: Lucide React - `Menu` (24px)
- **Close Icon**: Lucide React - `X` (24px)
- **Arrow Right**: Lucide React - `ArrowRight` (16px)

---

# Section 2: Hero Section

## Purpose
Capture attention, communicate platform value, and drive primary conversion (campaign search/registration).

## Layout
- **Container**: Full width, min-height 100vh
- **Content Width**: 1280px (centered)
- **Grid**: 2 columns (desktop), 1 column (mobile)
  - Left: Content (50%)
  - Right: Illustration/Visual (50%)

## Structure

### Background
- **Base Color**: Smooth gradient from #F8FAFC to #EFF6FF (light blue tint)
- **Overlay Elements**: 
  - Subtle animated gradient orbs (opacity 0.03)
  - Position: Top-right and bottom-left
  - Colors: Primary Blue and Secondary Green
  - Animation: Slow drift (8s ease-in-out infinite)

### Left Column (Text & CTAs)

#### Headline
- **Text**: "Empower Change. Earn Impact Rewards."
- **Typography**: H1 (56px/67px Desktop, 40px Mobile)
- **Weight**: 700 Bold
- **Color**: Dark Navy (#0F172A)
- **Letter Spacing**: -1.5px
- **Margin Bottom**: 24px
- **Animation**: Fade in + slide up (500ms, 0ms delay)

#### Subheadline
- **Text**: "Join millions discovering, participating, and earning rewards from high-impact social campaigns. Powered by AI-driven insights."
- **Typography**: Large Body (18px/28px)
- **Weight**: 400 Regular
- **Color**: Gray 600 (#4B5563)
- **Line Height**: 1.5 (28px)
- **Margin Bottom**: 32px
- **Animation**: Fade in + slide up (500ms, 100ms delay)

#### Search Campaign Bar
- **Container**:
  - Background: White
  - Border: 1px solid Gray 200
  - Border Radius: xl (16px)
  - Padding: 12px 16px
  - Width: 100%
  - Shadow: 0 4px 12px rgba(15, 23, 42, 0.08)
  - Margin Bottom: 32px
  - Animation: Fade in + slide up (500ms, 200ms delay)

- **Internal Structure** (Flex row):
  - Icon: Search (Lucide - Search, 20px, Gray 400)
  - Input Field:
    - Placeholder: "Search campaigns, causes, or organizations..."
    - Typography: 16px Regular
    - Border: None
    - Flex: 1
    - Color: Dark Navy
    - Placeholder Color: Gray 400
  - Button:
    - Background: Transparent
    - Text: "Search"
    - Icon: ArrowRight
    - Color: Primary Blue
    - Hover: Background Gray 50

- **States**:
  - Focus: Border color Primary Blue, shadow Primary Blue at 0.1 opacity
  - Typing: Cursor animation

#### CTA Buttons Container
- **Layout**: Flex row, wrap on tablet/mobile
- **Gap**: 16px
- **Margin Bottom**: 48px
- **Animation**: Fade in + slide up (500ms, 300ms delay)

**Primary CTA Button**
- **Text**: "Start Your Journey"
- **Background**: Primary Blue (#2563EB)
- **Text Color**: White
- **Padding**: 14px 24px
- **Border Radius**: lg (12px)
- **Typography**: 16px Semi-Bold
- **Icon**: Chevron Right (Lucide - ChevronRight)
- **Hover State**:
  - Background: #1D4ED8
  - Shadow: 0 12px 32px rgba(37, 99, 235, 0.3)
  - Transform: translateY(-2px)
- **Active State**: Scale 0.96
- **Transition**: 200ms ease-out

**Secondary CTA Button**
- **Text**: "Explore Campaigns"
- **Background**: White
- **Border**: 2px solid Gray 300
- **Text Color**: Dark Navy
- **Padding**: 12px 22px
- **Border Radius**: lg (12px)
- **Typography**: 16px Semi-Bold
- **Icon**: Play (Lucide - Play)
- **Hover State**:
  - Border Color: Primary Blue
  - Text Color: Primary Blue
  - Background: Gray 50
- **Transition**: 200ms ease-out

#### Trust Indicators (Below Buttons)
- **Layout**: Flex row, gap 24px
- **Margin Top**: 24px

**Individual Indicator**:
- **Layout**: Flex column, gap 4px
- **Alignment**: Left aligned
- **Element 1**: Large number
  - Typography: 24px Bold
  - Color: Primary Blue
  - Animation: Counter (from 0 to final number, 2s on scroll into view)
- **Element 2**: Label text
  - Typography: 14px Regular
  - Color: Gray 600

**Indicators**:
1. "50K+" | "Active Volunteers"
2. "1200+" | "Campaigns Live"
3. "₹2.5Cr+" | "Impact Created"

### Right Column (Illustration)
- **Content**: Hero illustration/gradient graphic
- **Dimensions**: Responsive, max-width 500px
- **Background**: Gradient card (from light blue to light green)
- **Border Radius**: 2xl (24px)
- **Padding**: 40px
- **Shadow**: 0 20px 48px rgba(15, 23, 42, 0.12)
- **Animation**: 
  - Fade in + scale (from 0.9) (600ms, 200ms delay)
  - Floating motion: translateY with sine wave (4px movement, 3s cycle, continuous)

**Placeholder Illustration**:
- Gradient background: Primary Blue to Secondary Green
- Icons representing diversity, community, impact
- Floating elements with subtle animations
- Accessibility: Alt text and description

## Responsive Behavior

### Desktop (>1024px)
- **Layout**: 2 columns, 50-50 split
- **Max Width**: 1280px
- **Padding**: 80px 24px (top-bottom), 40px (sides)
- **Height**: min-height 100vh

### Tablet (768px - 1024px)
- **Layout**: 2 columns, but tighter spacing
- **Padding**: 64px 24px
- **Font Sizes**: Adjusted (H1: 40px)
- **Illustration**: 70% width

### Mobile (<768px)
- **Layout**: 1 column (stacked vertically)
- **Padding**: 48px 16px
- **Font Sizes**: H1 32px
- **Illustration**: Full width below text
- **Min Height**: auto (not full viewport)
- **Search Bar**: Slightly smaller padding
- **Buttons**: Stack vertically, full width
- **Trust Indicators**: Grid 2x2

## Spacing
- **Content Padding**: 80px (desktop), 64px (tablet), 48px (mobile)
- **Headline to Subheadline**: 24px
- **Subheadline to Search**: 32px
- **Search to Buttons**: 32px
- **Buttons to Indicators**: 24px
- **Column Gap**: 48px (desktop only)

## Icons (Lucide React)
- Search: `Search` (20px, Gray 400)
- Primary Button: `ChevronRight` (16px, White)
- Secondary Button: `Play` (16px, Navy)
- Illustration: Custom SVG or gradient shapes

## Animations
1. **Container Entrance** (staggered children):
   - Fade in + slide up from 20px below
   - Duration: 500ms
   - Stagger delay: 100ms between elements

2. **Gradient Orbs** (background):
   - Continuous floating motion
   - Duration: 8s
   - Easing: ease-in-out
   - Movement: 20px vertical drift

3. **Illustration**:
   - Initial: Fade in + scale from 0.9
   - Continuous: Floating motion ±4px vertical
   - Duration: 3s per cycle

4. **Button Hover**:
   - Scale up 1.05
   - Shadow enhancement
   - Transition: 150ms ease-out

5. **Counter Animation**:
   - Triggers on scroll into view
   - Duration: 2s
   - Easing: ease-out
   - Counts from 0 to target value

## Accessibility
- **ARIA Labels**: All buttons have descriptive labels
- **Heading Hierarchy**: H1 for main headline
- **Color Contrast**: WCAG AA compliant (4.5:1)
- **Focus States**: Visible outline (2px, Primary Blue)
- **Skip Links**: "Skip to main content" (if applicable)
- **Keyboard Navigation**: Fully accessible
- **Motion**: Respects `prefers-reduced-motion` media query

---

# Section 3: Trusted By

## Purpose
Build credibility by showcasing organizations using ReachNova.

## Layout
- **Container**: Full width
- **Background**: White
- **Padding**: 64px 24px (desktop), 48px 16px (mobile)
- **Max Content Width**: 1280px (centered)
- **Border**: Top 1px solid Gray 100

## Structure

### Header
- **Alignment**: Center
- **Margin Bottom**: 48px

**Subheading**
- **Text**: "Trusted by"
- **Typography**: 14px Semi-Bold, uppercase
- **Letter Spacing**: 1px
- **Color**: Gray 500 (#6B7280)
- **Margin Bottom**: 12px

**Title**
- **Text**: "Leading Organizations Partner With Us"
- **Typography**: H3 (32px/40px Desktop, 24px Mobile)
- **Weight**: 700 Bold
- **Color**: Dark Navy
- **Alignment**: Center
- **Max Width**: 600px (centered)

### Logo Grid

**Container**:
- **Display**: CSS Grid
- **Grid Columns**: 
  - Desktop: 5 columns (equal width)
  - Tablet: 3 columns
  - Mobile: 2 columns
- **Gap**: 32px (desktop), 24px (tablet), 16px (mobile)
- **Alignment**: Items center
- **Padding**: 0 24px (desktop), 0 16px (mobile)

**Logo Item**:
- **Container**:
  - Background: Gray 50
  - Padding: 24px
  - Border Radius: lg (12px)
  - Border: 1px solid Gray 200
  - Display: Flex, align-items center, justify-content center
  - Min Height: 100px
  - Transition: 200ms ease-out
  
- **Hover State**:
  - Background: Gray 100
  - Border Color: Gray 300
  - Shadow: 0 8px 16px rgba(15, 23, 42, 0.08)
  - Transform: translateY(-4px)

- **Logo Image**:
  - Max Height: 48px
  - Max Width: 140px
  - Grayscale: 100%
  - Opacity: 0.7
  - Hover: Grayscale 0%, Opacity 1
  - Transition: 200ms ease-out

**Logo Categories**:

1. **NGO Logos** (3-4):
   - UNICEF style
   - Save the Children style
   - Doctors Without Borders style
   - Red Cross style

2. **Government** (2):
   - Ministry style logos
   - Government seal style

3. **CSR Companies** (3-4):
   - Tech company logos
   - Corporate logos
   - Fortune 500 style

## Spacing
- **Section Padding**: 64px top/bottom
- **Title Margin Bottom**: 48px
- **Grid Gap**: 32px (desktop)
- **Logo Item Padding**: 24px

## Colors
- **Background**: White
- **Logo Container**: Gray 50 (#F9FAFB)
- **Logo Container Border**: Gray 200 (#E5E7EB)
- **Text**: Dark Navy

## Animations
- **Logo Entrance**: Fade in + slide up (staggered, 300ms each)
- **Logo Hover**: Scale 1.02, transform translateY(-4px), 200ms ease-out
- **Border/Shadow**: Cross-fade transition on hover

## Responsive Behavior
- **Desktop**: 5 columns, full 1280px width
- **Tablet**: 3 columns, 768px width
- **Mobile**: 2 columns, full width (16px padding each side)

## Accessibility
- **Images**: Alt text: "[Organization Name] Logo"
- **Semantic**: `<section>` with proper heading hierarchy
- **Contrast**: Gray 50 background provides sufficient contrast

---

# Section 4: Featured Campaigns

## Purpose
Showcase active campaigns with key details, encouraging user exploration and participation.

## Layout
- **Container**: Full width, gradient background
- **Background**: Subtle gradient (White to Gray 50)
- **Padding**: 80px 24px (desktop), 64px 16px (mobile)
- **Max Content Width**: 1280px (centered)

## Structure

### Section Header
- **Alignment**: Center
- **Margin Bottom**: 64px

**Subheading**
- **Text**: "Discover Impact"
- **Typography**: 14px Semi-Bold, uppercase
- **Letter Spacing**: 1px
- **Color**: Primary Blue (#2563EB)
- **Margin Bottom**: 12px

**Title**
- **Text**: "Featured Campaigns Making a Difference"
- **Typography**: H2 (44px/54px Desktop, 32px Mobile)
- **Weight**: 700 Bold
- **Color**: Dark Navy
- **Margin Bottom**: 16px

**Description**
- **Text**: "Join thousands of volunteers participating in meaningful social impact initiatives."
- **Typography**: 18px Regular
- **Color**: Gray 600
- **Max Width**: 600px (centered)

### Campaign Cards Grid

**Container**:
- **Display**: CSS Grid
- **Grid Columns**:
  - Desktop: 3 columns (equal width)
  - Tablet: 2 columns
  - Mobile: 1 column
- **Gap**: 28px
- **Auto Rows**: Auto

**Individual Card**:
- **Container**:
  - Background: White
  - Border Radius: xl (16px)
  - Border: 1px solid Gray 200
  - Overflow: hidden
  - Shadow: 0 2px 8px rgba(15, 23, 42, 0.08)
  - Transition: 300ms ease-out
  - Display: Flex, flex-direction column
  - Height: 100% (equal height)
  
- **Hover State**:
  - Border Color: Primary Blue
  - Shadow: 0 12px 32px rgba(15, 23, 42, 0.12)
  - Transform: translateY(-8px)
  - Transition: 300ms cubic-bezier(0.4, 0, 0.2, 1)

#### Card Image Section
- **Dimensions**: Full width, 200px height
- **Background**: Gradient (Primary Blue to Secondary Green)
- **Object Fit**: Cover
- **Position**: Relative (for overlay badge)
- **Overlay Badge** (top-right):
  - Background: Primary Blue with 90% opacity
  - Padding: 8px 12px
  - Border Radius: md (8px)
  - Margin: 12px
  - Typography: 12px Semi-Bold, White
  - Example: "ACTIVE"

#### Card Content Section
- **Padding**: 20px
- **Display**: Flex, flex-direction column
- **Gap**: 12px
- **Flex**: 1

**Category Tag**
- **Background**: Primary Blue (10% opacity = rgba(37, 99, 235, 0.1))
- **Text**: 12px Semi-Bold, Primary Blue
- **Padding**: 4px 8px
- **Border Radius**: sm (4px)
- **Width**: fit-content
- **Options**: Education, Healthcare, Environment, etc.

**Campaign Title**
- **Typography**: H4 (20px/28px)
- **Weight**: 600 Semi-Bold
- **Color**: Dark Navy
- **Line Clamp**: 2 lines (ellipsis)
- **Margin**: 4px 0

**Organization Name**
- **Typography**: 14px Regular
- **Color**: Gray 600
- **Icon**: Building (Lucide - Building2, 14px, Gray 400)
- **Display**: Flex, align-items center
- **Gap**: 6px

#### Card Stats Section
- **Display**: Grid, 2 columns
- **Gap**: 12px
- **Padding**: 12px 0
- **Border**: 1px solid Gray 100 (top and bottom)

**Individual Stat**:
- **Display**: Flex, flex-direction column
- **Gap**: 4px

**Stat Value**
- **Typography**: 16px Bold
- **Color**: Primary Blue
- **Options**: "2,450" (participants), "8.5/10" (impact score)

**Stat Label**
- **Typography**: 12px Regular
- **Color**: Gray 600
- **Options**: "Joined", "Impact Score"

#### Card Footer
- **Display**: Flex, gap 8px
- **Padding**: 12px 0
- **Margin Top**: auto

**Location Badge**
- **Icon**: MapPin (Lucide - MapPin, 14px, Gray 400)
- **Typography**: 12px Regular
- **Color**: Gray 600
- **Text**: City name or region

**Join Button**
- **Background**: Secondary Green (#22C55E)
- **Text**: 14px Semi-Bold, White
- **Padding**: 8px 12px
- **Border Radius**: md (8px)
- **Icon**: Arrow Right (Lucide - ArrowRight, 14px)
- **Margin Left**: auto
- **Hover State**:
  - Background: #16A34A (darker green)
  - Shadow: 0 8px 16px rgba(34, 197, 94, 0.3)
- **Transition**: 150ms ease-out

### View All Button
- **Container**: Center aligned, margin-top 48px
- **Button Text**: "View All Campaigns"
- **Background**: White
- **Border**: 2px solid Primary Blue (#2563EB)
- **Text Color**: Primary Blue
- **Padding**: 12px 24px
- **Border Radius**: lg (12px)
- **Typography**: 16px Semi-Bold
- **Icon**: ArrowRight
- **Hover State**:
  - Background: Gray 50
  - Transform: translateX(4px)
  - Transition: 150ms ease-out

## Responsive Behavior
- **Desktop**: 3 columns, full width grid
- **Tablet**: 2 columns, padding 64px 24px
- **Mobile**: 1 column, full width (stacked)
- **Card Height**: Equal across grid (flexbox ensures consistency)

## Spacing
- **Section Padding**: 80px top/bottom, 24px sides
- **Header Margin Bottom**: 64px
- **Grid Gap**: 28px
- **Card Padding**: 20px
- **Stats Grid Gap**: 12px

## Colors
- **Background**: White to Gray 50 gradient
- **Card**: White with subtle border
- **Category Tag**: Primary Blue (10% opacity)
- **Impact Badge**: Secondary Green
- **Button**: Secondary Green

## Icons
- **Category**: Lucide React icon matching category (Heart, BookOpen, Leaf, etc.)
- **Organization**: `Building2` (14px)
- **Location**: `MapPin` (14px)
- **Button**: `ArrowRight` (14px)

## Animations
1. **Card Entrance**: Fade in + slide up (staggered, 300ms delay)
2. **Card Hover**: 
   - Transform translateY(-8px)
   - Shadow enhancement
   - Border color Primary Blue
   - Duration: 300ms ease-out
3. **Image Overlay**: Slight zoom (1.05) on hover
4. **Button Hover**: Scale 1.02, icon slide right 4px

## Accessibility
- **Images**: Campaign image alt text
- **Cards**: Semantic `<article>` tags
- **Buttons**: Clear labels and ARIA attributes
- **Keyboard**: Cards are clickable with Enter key
- **Focus**: Visible focus outline on all interactive elements

---

# Section 5: Campaign Categories

## Purpose
Help users discover campaigns by interest, increasing engagement through categorization.

## Layout
- **Container**: Full width, White background
- **Padding**: 80px 24px (desktop), 64px 16px (mobile)
- **Max Content Width**: 1280px (centered)

## Structure

### Section Header
- **Alignment**: Center
- **Margin Bottom**: 64px

**Title**
- **Text**: "Explore by Category"
- **Typography**: H2 (44px/54px)
- **Weight**: 700 Bold
- **Color**: Dark Navy
- **Margin Bottom**: 16px

**Description**
- **Text**: "Find campaigns aligned with your passion and values."
- **Typography**: 18px Regular
- **Color**: Gray 600

### Categories Grid

**Container**:
- **Display**: CSS Grid
- **Grid Columns**:
  - Desktop: 4 columns
  - Tablet: 3 columns
  - Mobile: 2 columns
- **Gap**: 20px

**Individual Category Card**:

- **Container**:
  - Background: White
  - Border: 2px solid Gray 200
  - Border Radius: lg (12px)
  - Padding: 28px 20px
  - Display: Flex, flex-direction column, align-items center, text-align center
  - Min Height: 180px
  - Cursor: pointer
  - Transition: 300ms ease-out
  - Position: Relative

- **Hover State**:
  - Border Color: Primary Blue
  - Background: Gray 50
  - Transform: translateY(-6px) scale(1.02)
  - Shadow: 0 12px 28px rgba(37, 99, 235, 0.15)
  - Transition: 300ms cubic-bezier(0.4, 0, 0.2, 1)

#### Icon Container
- **Width**: 56px
- **Height**: 56px
- **Background**: Gradient (category-specific)
- **Border Radius**: full (9999px)
- **Display**: Flex, align-items center, justify-content center
- **Margin Bottom**: 16px
- **Icon Size**: 28px
- **Transition**: 200ms ease-out

**Hover Icon State**:
- **Transform**: Scale 1.15, rotate 10deg
- **Transition**: 200ms ease-out

#### Category Title
- **Typography**: 18px Semi-Bold
- **Weight**: 600
- **Color**: Dark Navy
- **Margin Bottom**: 8px

#### Category Count
- **Typography**: 14px Regular
- **Color**: Gray 600
- **Text**: "245 Campaigns"
- **Icon**: Chevron Right (appears on hover)

### Categories List

| Category | Icon | Icon Background Gradient | Count |
|----------|------|-------------------------|-------|
| **Education** | BookOpen | Blue → Light Blue | 245+ |
| **Healthcare** | Heart | Red → Light Red | 189+ |
| **Environment** | Leaf | Green → Light Green | 312+ |
| **Women Empowerment** | Star | Purple → Light Purple | 156+ |
| **Disaster Relief** | AlertCircle | Orange → Light Orange | 78+ |
| **Animal Welfare** | Paw | Pink → Light Pink | 134+ |
| **Blood Donation** | Droplet | Red → Light Red | 92+ |
| **Community Service** | Users | Blue → Light Blue | 267+ |

## Responsive Behavior
- **Desktop**: 4 columns, spacing 1280px
- **Tablet**: 3 columns, spacing 768px
- **Mobile**: 2 columns, full width

## Spacing
- **Section Padding**: 80px top/bottom
- **Header Margin Bottom**: 64px
- **Grid Gap**: 20px
- **Card Padding**: 28px 20px
- **Icon Margin Bottom**: 16px
- **Title Margin Bottom**: 8px

## Colors
- **Background**: White
- **Card Border**: Gray 200 → Primary Blue (hover)
- **Card Background**: White → Gray 50 (hover)
- **Text**: Dark Navy

## Icons (Lucide React)
- **Education**: `BookOpen` (28px)
- **Healthcare**: `Heart` (28px)
- **Environment**: `Leaf` (28px)
- **Women Empowerment**: `Star` (28px)
- **Disaster Relief**: `AlertCircle` (28px)
- **Animal Welfare**: `Paw` (28px)
- **Blood Donation**: `Droplet` (28px)
- **Community Service**: `Users` (28px)

## Animations
1. **Card Entrance**: Fade in + slide up (staggered)
2. **Card Hover**:
   - Scale 1.02
   - Transform translateY(-6px)
   - Border color change Primary Blue
   - Shadow enhancement
   - Duration: 300ms cubic-bezier(0.4, 0, 0.2, 1)
3. **Icon Hover**:
   - Scale 1.15
   - Rotate 10deg
   - Duration: 200ms ease-out

## Accessibility
- **ARIA**: Cards have role="button" if clickable
- **Keyboard**: Tab through all cards
- **Focus**: Visible 2px outline
- **Text**: High contrast (WCAG AA)

---

# Section 6: How ReachNova Works

## Purpose
Educate users on platform workflow, building confidence through transparency.

## Layout
- **Container**: Full width
- **Background**: Subtle gradient (Gray 50 to White)
- **Padding**: 80px 24px (desktop), 64px 16px (mobile)
- **Max Content Width**: 1280px (centered)

## Structure

### Section Header
- **Alignment**: Center
- **Margin Bottom**: 64px

**Subheading**
- **Text**: "The Process"
- **Typography**: 14px Semi-Bold, uppercase
- **Letter Spacing**: 1px
- **Color**: Primary Blue
- **Margin Bottom**: 12px

**Title**
- **Text**: "How ReachNova Works"
- **Typography**: H2 (44px/54px)
- **Weight**: 700 Bold
- **Color**: Dark Navy

### Steps Container

**Layout**:
- **Display**: Grid
- **Grid Columns**: 
  - Desktop: 4 columns (1 per step)
  - Tablet: 2 columns
  - Mobile: 1 column
- **Gap**: 32px (horizontal), 48px (vertical on mobile)
- **Position**: Relative (for connector lines)

#### Step Item

**Container**:
- **Display**: Flex, flex-direction column, align-items center
- **Text Align**: Center
- **Position**: Relative

**Step Number Badge**
- **Size**: 64px x 64px
- **Background**: Primary Blue (#2563EB)
- **Border Radius**: full (9999px)
- **Display**: Flex, align-items center, justify-content center
- **Typography**: H2 (32px Semi-Bold), White
- **Margin Bottom**: 20px
- **Shadow**: 0 8px 16px rgba(37, 99, 235, 0.3)
- **Animation**: Float up/down continuously

**Step Icon Container** (overlaid on badge)
- **Position**: Absolute (top-right of badge)
- **Icon**: Category-specific (see below)
- **Size**: 24px
- **Background**: Secondary Green
- **Border Radius**: full
- **Padding**: 4px (icon centered within circle)

**Step Title**
- **Typography**: H4 (24px Semi-Bold)
- **Color**: Dark Navy
- **Margin Bottom**: 12px
- **Max Width**: 200px (centered)

**Step Description**
- **Typography**: 16px Regular
- **Color**: Gray 600
- **Line Height**: 1.6
- **Max Width**: 260px (centered)

### Connector Lines (Desktop Only)
- **Position**: Absolute, between step badges
- **Line**: 2px solid Primary Blue
- **Animation**: Animated gradient (left to right, 2s loop)
- **Height**: ~4px above badges
- **Opacity**: 0.3 (subtle)

### Steps Content

| Step | Title | Description | Icon |
|------|-------|-------------|------|
| **1** | Organizations Publish | NGOs, governments, and CSR companies create campaigns with goals and details. | `Rocket` |
| **2** | AI Analyzes | Our AI engine analyzes impact potential, target audience, and engagement metrics. | `Zap` |
| **3** | Users Discover | Volunteers find campaigns personalized to their interests and location. | `Search` |
| **4** | Earn & Impact | Participate, contribute, and earn rewards while creating real social change. | `Trophy` |

## Responsive Behavior
- **Desktop**: 4 columns with connector lines
- **Tablet**: 2 columns (2x2 grid)
- **Mobile**: 1 column (vertical stack, no connector lines)

## Spacing
- **Section Padding**: 80px top/bottom
- **Header Margin Bottom**: 64px
- **Grid Gap**: 32px horizontal, 48px vertical
- **Badge Margin Bottom**: 20px
- **Title Margin Bottom**: 12px

## Colors
- **Background**: Gradient Gray 50 to White
- **Step Badge**: Primary Blue
- **Icon Circle**: Secondary Green
- **Text**: Dark Navy, Gray 600

## Icons (Lucide React)
- **Step 1**: `Rocket` (24px, White)
- **Step 2**: `Zap` (24px, White)
- **Step 3**: `Search` (24px, White)
- **Step 4**: `Trophy` (24px, White)

## Animations
1. **Step Badge Entrance**: Fade in + scale (0.8 → 1)
2. **Badge Float**: 
   - Continuous Y-axis movement (±8px)
   - Duration: 3s
   - Easing: ease-in-out infinite
3. **Connector Line**:
   - Animated gradient (0% → 100%)
   - Duration: 2s
   - Easing: ease-in-out infinite
   - Repeats after completion
4. **Step Content Entrance**: Fade in, staggered 100ms delay

## Accessibility
- **Semantic**: `<ol>` ordered list for steps
- **Focus**: Visible outline on badges
- **High Contrast**: WCAG AA compliant
- **Motion**: Respects `prefers-reduced-motion`

---

# Section 7: AI Features

## Purpose
Highlight AI-driven capabilities that differentiate ReachNova and improve user experience.

## Layout
- **Container**: Full width, White background
- **Padding**: 80px 24px (desktop), 64px 16px (mobile)
- **Max Content Width**: 1280px (centered)

## Structure

### Section Header
- **Alignment**: Center
- **Margin Bottom**: 64px

**Subheading**
- **Text**: "Powered by AI"
- **Typography**: 14px Semi-Bold, uppercase
- **Letter Spacing**: 1px
- **Color**: Accent Amber (#F59E0B)
- **Margin Bottom**: 12px

**Title**
- **Text**: "Intelligent Campaign Discovery"
- **Typography**: H2 (44px/54px)
- **Weight**: 700 Bold
- **Color**: Dark Navy
- **Margin Bottom**: 16px

**Description**
- **Text**: "Machine learning algorithms that understand, recommend, and predict impact."
- **Typography**: 18px Regular
- **Color**: Gray 600
- **Max Width**: 600px (centered)

### Features Grid

**Container**:
- **Display**: CSS Grid
- **Grid Columns**:
  - Desktop: 2x2 grid (2 columns, 2 rows)
  - Tablet: 2 columns
  - Mobile: 1 column
- **Gap**: 32px

#### Individual Feature Card

**Container**:
- **Background**: White
- **Border**: 1px solid Gray 200
- **Border Radius**: xl (16px)
- **Padding**: 32px
- **Display**: Flex, flex-direction column
- **Min Height**: 240px
- **Shadow**: 0 2px 8px rgba(15, 23, 42, 0.08)
- **Transition**: 300ms ease-out
- **Position**: Relative
- **Overflow**: Hidden

**Background Gradient Overlay** (top-right corner):
- **Position**: Absolute
- **Width**: 200px
- **Height**: 200px
- **Background**: Radial gradient (feature color, 10% opacity)
- **Top**: -100px
- **Right**: -100px
- **Border Radius**: full
- **Pointer Events**: None
- **Opacity**: 0.5

**Hover State**:
- **Border Color**: Accent Amber
- **Shadow**: 0 12px 28px rgba(245, 158, 11, 0.15)
- **Transform**: translateY(-6px)
- **Background Overlay**: Opacity increases to 0.7

#### Icon Container
- **Width**: 52px
- **Height**: 52px
- **Background**: Feature-specific gradient
- **Border Radius**: lg (12px)
- **Display**: Flex, align-items center, justify-content center
- **Margin Bottom**: 20px
- **Icon Size**: 24px
- **Icon Color**: White

#### Feature Title
- **Typography**: H4 (24px Semi-Bold)
- **Weight**: 600
- **Color**: Dark Navy
- **Margin Bottom**: 12px

#### Feature Description
- **Typography**: 16px Regular
- **Color**: Gray 600
- **Line Height**: 1.6
- **Flex**: 1 (pushes button to bottom)

#### Learn More Link (Optional)
- **Typography**: 14px Semi-Bold
- **Color**: Primary Blue
- **Margin Top**: 16px
- **Icon**: ArrowRight (Lucide, 14px)
- **Display**: Inline-flex, gap 6px
- **Hover**: 
  - Color: Accent Amber
  - Transform: translateX(2px)

### Features Content

| Feature | Title | Description | Icon | Icon Background |
|---------|-------|-------------|------|-----------------|
| **1** | Campaign Understanding | AI analyzes campaign content to understand goals, target audience, and social impact depth. | `Brain` | Primary Blue |
| **2** | AI Impact Score | Predictive scoring system estimates real-world impact based on historical data and metrics. | `BarChart3` | Secondary Green |
| **3** | Audience Prediction | Machine learning identifies high-likelihood participants for each campaign. | `Users` | Accent Amber |
| **4** | Personalized Recommendations | Curated campaign suggestions based on user interests, location, and past participation. | `Target` | Purple (#A78BFA) |

## Responsive Behavior
- **Desktop**: 2x2 grid, full content width
- **Tablet**: 2 columns, tighter spacing
- **Mobile**: 1 column, full width stacked

## Spacing
- **Section Padding**: 80px top/bottom
- **Header Margin Bottom**: 64px
- **Grid Gap**: 32px
- **Card Padding**: 32px
- **Icon Margin Bottom**: 20px
- **Title Margin Bottom**: 12px
- **Link Margin Top**: 16px

## Colors
- **Background**: White
- **Card Background**: White with gradient overlay
- **Card Border**: Gray 200 → Accent Amber (hover)
- **Feature 1 Icon BG**: Primary Blue (#2563EB)
- **Feature 2 Icon BG**: Secondary Green (#22C55E)
- **Feature 3 Icon BG**: Accent Amber (#F59E0B)
- **Feature 4 Icon BG**: Purple (#A78BFA)

## Icons (Lucide React)
- **Campaign Understanding**: `Brain` (24px, White)
- **Impact Score**: `BarChart3` (24px, White)
- **Audience Prediction**: `Users` (24px, White)
- **Personalized Recommendations**: `Target` (24px, White)

## Animations
1. **Card Entrance**: Fade in + slide up (staggered, 300ms)
2. **Card Hover**:
   - Transform translateY(-6px)
   - Border color Accent Amber
   - Background overlay opacity increase
   - Duration: 300ms ease-out
3. **Icon Scale**: Scale 1.1 on card hover
4. **Background Gradient**: Subtle animated gradient (slow pulse)

## Accessibility
- **Semantic**: `<section>` with heading hierarchy
- **Focus**: Visible outline on cards and links
- **Color Contrast**: WCAG AA compliant
- **Keyboard**: Tab through all elements

---

# Section 8: Statistics

## Purpose
Demonstrate platform scale and impact through animated counter statistics.

## Layout
- **Container**: Full width
- **Background**: Gradient (Primary Blue to dark blue)
- **Padding**: 80px 24px (desktop), 64px 16px (mobile)
- **Max Content Width**: 1280px (centered)
- **Color**: White text on dark background

## Structure

### Section Header
- **Alignment**: Center
- **Margin Bottom**: 64px

**Title**
- **Text**: "ReachNova by the Numbers"
- **Typography**: H2 (44px/54px, White)
- **Weight**: 700 Bold
- **Margin Bottom**: 16px

**Description**
- **Text**: "Join a movement of millions creating real social impact."
- **Typography**: 18px Regular
- **Color**: rgba(255, 255, 255, 0.8)
- **Max Width**: 600px (centered)

### Stats Grid

**Container**:
- **Display**: CSS Grid
- **Grid Columns**:
  - Desktop: 4 columns
  - Tablet: 2 columns
  - Mobile: 2 columns
- **Gap**: 40px (horizontal), 48px (vertical)

#### Individual Stat Card

**Container**:
- **Display**: Flex, flex-direction column, align-items center
- **Text Align**: Center
- **Padding**: 24px
- **Border Radius**: lg (12px)
- **Background**: rgba(255, 255, 255, 0.1) (glassmorphism)
- **Border**: 1px solid rgba(255, 255, 255, 0.2)
- **Backdrop Filter**: blur(10px)
- **Transition**: 300ms ease-out

**Hover State** (Optional):
- **Background**: rgba(255, 255, 255, 0.15)
- **Border**: 1px solid rgba(255, 255, 255, 0.4)
- **Transform**: translateY(-4px)

#### Icon Container
- **Width**: 48px
- **Height**: 48px
- **Background**: rgba(255, 255, 255, 0.2)
- **Border Radius**: lg (12px)
- **Display**: Flex, align-items center, justify-content center
- **Icon Size**: 24px
- **Icon Color**: White
- **Margin Bottom**: 16px

#### Stat Value (Counter)
- **Typography**: 48px Bold
- **Color**: White
- **Margin Bottom**: 8px
- **Font Variant Numeric**: tabular-nums (for smooth counter animation)
- **Animation**: Count from 0 to target (2.5s on scroll into view, easing: ease-out)

#### Stat Label
- **Typography**: 16px Regular
- **Color**: rgba(255, 255, 255, 0.8)

### Stats Content

| Stat | Icon | Value | Label |
|------|------|-------|-------|
| **1** | `Users` | 50K+ | Active Volunteers |
| **2** | `Zap` | 1,200+ | Live Campaigns |
| **3** | `MapPin` | 15+ | Countries |
| **4** | `Heart` | ₹2.5Cr+ | Impact Created |

## Responsive Behavior
- **Desktop**: 4 columns, full width
- **Tablet**: 2 columns (2x2 grid)
- **Mobile**: 2 columns (2x2 grid on large mobile, stack on small)

## Spacing
- **Section Padding**: 80px top/bottom
- **Header Margin Bottom**: 64px
- **Grid Gap**: 40px horizontal, 48px vertical
- **Card Padding**: 24px
- **Icon Margin Bottom**: 16px
- **Value Margin Bottom**: 8px

## Colors
- **Background**: Linear gradient Primary Blue (#2563EB) to Dark Blue (#1E40AF)
- **Card Background**: rgba(255, 255, 255, 0.1)
- **Card Border**: rgba(255, 255, 255, 0.2)
- **Text**: White
- **Label**: rgba(255, 255, 255, 0.8)

## Icons (Lucide React)
- **Volunteers**: `Users` (24px, White)
- **Campaigns**: `Zap` (24px, White)
- **Countries**: `MapPin` (24px, White)
- **Impact**: `Heart` (24px, White)

## Animations
1. **Section Entrance**: Fade in (300ms)
2. **Stat Card Entrance**: Fade in + slide up (staggered, 200ms each)
3. **Counter Animation**:
   - Triggers on scroll into view
   - Duration: 2.5s
   - Easing: ease-out cubic
   - Format: Numbers increment smoothly (not jump)
   - Suffix: +, K, Cr attached after counter complete
4. **Icon Rotation**: Subtle 3D rotation effect on card hover
5. **Card Hover**: Scale 1.02, translateY(-4px), shadow enhancement

## Accessibility
- **ARIA**: Live region (aria-live="polite") for counter updates
- **High Contrast**: White on blue provides WCAG AAA contrast
- **Semantic**: `<section>` with proper heading
- **Motion**: Respects `prefers-reduced-motion`

---

# Section 9: Testimonials

## Purpose
Build social proof through user testimonials, increasing trust and conversion.

## Layout
- **Container**: Full width, White background
- **Padding**: 80px 24px (desktop), 64px 16px (mobile)
- **Max Content Width**: 1280px (centered)

## Structure

### Section Header
- **Alignment**: Center
- **Margin Bottom**: 64px

**Subheading**
- **Text**: "Community Stories"
- **Typography**: 14px Semi-Bold, uppercase
- **Letter Spacing**: 1px
- **Color**: Primary Blue
- **Margin Bottom**: 12px

**Title**
- **Text**: "Voices from Our Community"
- **Typography**: H2 (44px/54px)
- **Weight**: 700 Bold
- **Color**: Dark Navy
- **Margin Bottom**: 16px

**Description**
- **Text**: "Real stories from volunteers and organizations making a difference."
- **Typography**: 18px Regular
- **Color**: Gray 600
- **Max Width**: 600px (centered)

### Testimonials Grid

**Container**:
- **Display**: CSS Grid
- **Grid Columns**:
  - Desktop: 3 columns
  - Tablet: 2 columns
  - Mobile: 1 column
- **Gap**: 28px

#### Individual Testimonial Card

**Container**:
- **Background**: White
- **Border**: 1px solid Gray 200
- **Border Radius**: xl (16px)
- **Padding**: 32px
- **Shadow**: 0 2px 8px rgba(15, 23, 42, 0.08)
- **Transition**: 300ms ease-out
- **Display**: Flex, flex-direction column

**Hover State**:
- **Border Color**: Primary Blue
- **Shadow**: 0 12px 28px rgba(37, 99, 235, 0.12)
- **Transform**: translateY(-6px)

#### Quote Mark Icon
- **Icon**: Quote (Lucide - Quote2, 24px)
- **Color**: Primary Blue
- **Opacity**: 0.2
- **Margin Bottom**: 12px

#### Testimonial Text
- **Typography**: 16px Regular
- **Color**: Gray 600
- **Line Height**: 1.6
- **Margin Bottom**: 20px
- **Font Style**: Italic
- **Quote Marks**: Include as text ("...")

#### Star Rating
- **Display**: Flex, gap 4px
- **Margin Bottom**: 20px
- **Star Count**: 5
- **Star Icon**: Star (Lucide - Star, 16px, Accent Amber)
- **Filled Star**: Full color (Accent Amber)

#### Author Section
- **Display**: Flex, gap 12px
- **Align Items**: Center
- **Margin Top**: auto

**Avatar**
- **Width**: 40px
- **Height**: 40px
- **Border Radius**: full (9999px)
- **Background**: Primary Blue gradient
- **Display**: Flex, align-items center, justify-content center
- **Typography**: 14px Semi-Bold, White
- **Content**: User initials (e.g., "RK" for Rajesh Kumar)

**Author Info**
- **Display**: Flex, flex-direction column
- **Gap**: 2px

**Author Name**
- **Typography**: 14px Semi-Bold
- **Color**: Dark Navy

**Author Title**
- **Typography**: 12px Regular
- **Color**: Gray 600
- **Content**: Role/Organization (e.g., "NGO Volunteer", "CSR Manager")

### Testimonials Content

| # | Quote | Author | Title | Rating |
|---|-------|--------|-------|--------|
| **1** | "ReachNova connected me with campaigns I'm passionate about. The rewards motivated me to contribute more consistently." | Priya Sharma | Environmental Activist | 5/5 |
| **2** | "The AI recommendations are incredibly accurate. It saved us hours finding the right volunteers for our disaster relief campaign." | Amit Patel | CSR Director, TechCorp | 5/5 |
| **3** | "Finally, a platform that makes volunteering accessible and rewarding. I've made lifelong friends through ReachNova." | Maria Santos | Community Leader | 5/5 |

## Responsive Behavior
- **Desktop**: 3 columns, full width
- **Tablet**: 2 columns (1x2 then 1x1)
- **Mobile**: 1 column, stacked

## Spacing
- **Section Padding**: 80px top/bottom
- **Header Margin Bottom**: 64px
- **Grid Gap**: 28px
- **Card Padding**: 32px
- **Quote Icon Margin Bottom**: 12px
- **Text Margin Bottom**: 20px
- **Rating Margin Bottom**: 20px
- **Avatar Gap**: 12px

## Colors
- **Background**: White
- **Card Background**: White
- **Card Border**: Gray 200 → Primary Blue (hover)
- **Quote Icon**: Primary Blue (20% opacity)
- **Text**: Gray 600
- **Author Name**: Dark Navy
- **Author Title**: Gray 600
- **Stars**: Accent Amber (#F59E0B)

## Icons (Lucide React)
- **Quote**: `Quote2` (24px, Primary Blue)
- **Star**: `Star` (16px, Accent Amber)

## Animations
1. **Card Entrance**: Fade in + slide up (staggered, 300ms)
2. **Card Hover**:
   - Transform translateY(-6px)
   - Border color Primary Blue
   - Shadow enhancement
   - Duration: 300ms ease-out
3. **Star Entrance**: Staggered scale animation (100ms delay)
4. **Avatar Entrance**: Fade in + scale

## Accessibility
- **Quotes**: Use semantic `<blockquote>` tag
- **Ratings**: ARIA label for screen readers (5 out of 5 stars)
- **High Contrast**: WCAG AA compliant
- **Focus**: Visible outline on cards

---

# Section 10: CTA Banner

## Purpose
Final conversion push with two distinct call-to-action options.

## Layout
- **Container**: Full width
- **Background**: Gradient with pattern
- **Padding**: 64px 24px (desktop), 48px 16px (mobile)
- **Max Content Width**: 1280px (centered)
- **Border Radius**: xl (16px, on content inner)

## Structure

### Background
- **Base Gradient**: Primary Blue (#2563EB) to Secondary Green (#22C55E)
- **Angle**: 135deg (top-left to bottom-right)
- **Overlay Pattern**: Subtle animated gradient orbs
- **Opacity**: 0.05
- **Animation**: Slow drift (10s infinite)

### Container Grid

**Layout**:
- **Display**: CSS Grid
- **Grid Columns**:
  - Desktop: 2 columns (equal width)
  - Tablet: 2 columns (equal width)
  - Mobile: 1 column
- **Gap**: 24px
- **Padding Inner**: 40px
- **Border Radius**: xl (16px)
- **Background**: White
- **Box Shadow**: 0 20px 48px rgba(15, 23, 42, 0.15)

#### Left Section (CTA 1)

**Container**:
- **Display**: Flex, flex-direction column
- **Align Items**: Flex-start
- **Justify Content**: Center
- **Padding**: 32px (additional, within card)
- **Gap**: 12px

**Icon Container**
- **Icon**: Megaphone (Lucide - Megaphone, 32px, Primary Blue)
- **Margin Bottom**: 8px

**Title**
- **Typography**: H3 (28px Semi-Bold)
- **Color**: Dark Navy
- **Margin Bottom**: 8px

**Description**
- **Typography**: 16px Regular
- **Color**: Gray 600
- **Line Height**: 1.5
- **Margin Bottom**: 16px

**Button**
- **Text**: "Become a Volunteer"
- **Background**: Primary Blue (#2563EB)
- **Text Color**: White
- **Padding**: 12px 24px
- **Border Radius**: lg (12px)
- **Typography**: 16px Semi-Bold
- **Icon**: ArrowRight (Lucide, 16px)
- **Width**: fit-content
- **Hover State**:
  - Background: #1D4ED8
  - Shadow: 0 8px 20px rgba(37, 99, 235, 0.3)
  - Transform: translateY(-2px)
- **Transition**: 150ms ease-out

#### Right Section (CTA 2)

**Container**:
- **Display**: Flex, flex-direction column
- **Align Items**: Flex-start
- **Justify Content**: Center
- **Padding**: 32px (additional, within card)
- **Gap**: 12px
- **Background**: Gray 50
- **Border Left**: 4px solid Secondary Green
- **Border Radius**: lg (12px)

**Icon Container**
- **Icon**: Building2 (Lucide - Building2, 32px, Secondary Green)
- **Margin Bottom**: 8px

**Title**
- **Typography**: H3 (28px Semi-Bold)
- **Color**: Dark Navy
- **Margin Bottom**: 8px

**Description**
- **Typography**: 16px Regular
- **Color**: Gray 600
- **Line Height**: 1.5
- **Margin Bottom**: 16px

**Button**
- **Text**: "Register Your Organization"
- **Background**: Secondary Green (#22C55E)
- **Text Color**: White
- **Padding**: 12px 24px
- **Border Radius**: lg (12px)
- **Typography**: 16px Semi-Bold
- **Icon**: ArrowRight (Lucide, 16px)
- **Width**: fit-content
- **Hover State**:
  - Background: #16A34A
  - Shadow: 0 8px 20px rgba(34, 197, 94, 0.3)
  - Transform: translateY(-2px)
- **Transition**: 150ms ease-out

## Responsive Behavior
- **Desktop**: 2 columns, equal width, full content width
- **Tablet**: 2 columns, equal width
- **Mobile**: 1 column, full width stacked

## Spacing
- **Section Padding**: 64px vertical, 24px horizontal
- **Container Padding**: 40px
- **Internal Card Padding**: 32px
- **Icon Margin Bottom**: 8px
- **Title Margin Bottom**: 8px
- **Description Margin Bottom**: 16px
- **Gap Between Cards**: 24px

## Colors
- **Background**: Gradient Primary Blue → Secondary Green
- **Card Background**: White (Left), Gray 50 (Right)
- **Card Border Left**: Secondary Green (4px)
- **Left Button**: Primary Blue
- **Right Button**: Secondary Green
- **Text**: Dark Navy, Gray 600

## Icons (Lucide React)
- **Volunteer CTA**: `Megaphone` (32px, Primary Blue)
- **Organization CTA**: `Building2` (32px, Secondary Green)
- **Button Arrow**: `ArrowRight` (16px, White)

## Animations
1. **Section Entrance**: Fade in + slide up (500ms)
2. **Background Orbs**: Slow drift animation (10s infinite, ease-in-out)
3. **Card Entrance**: Fade in (staggered 200ms)
4. **Button Hover**:
   - Scale 1.02
   - Transform translateY(-2px)
   - Shadow enhancement
   - Duration: 150ms ease-out
5. **Icon Rotation**: Subtle rotation on hover (5deg)

## Accessibility
- **Semantic**: Two distinct `<article>` cards
- **Button Labels**: Clear, descriptive text
- **High Contrast**: WCAG AA/AAA compliant
- **Focus**: Visible outline on buttons
- **Keyboard**: Tab through all interactive elements

---

# Section 11: Footer

## Purpose
Provide navigation, information, contact details, and newsletter signup.

## Layout
- **Container**: Full width
- **Background**: Dark Navy (#0F172A)
- **Padding**: 80px 24px (desktop), 64px 16px (mobile)
- **Text Color**: White

## Structure

### Footer Main (Before Copyright)

**Layout**:
- **Display**: CSS Grid
- **Grid Columns**:
  - Desktop: 5 columns
  - Tablet: 3 columns
  - Mobile: 1 column
- **Gap**: 40px (desktop), 32px (tablet)
- **Max Width**: 1280px (centered)
- **Margin Bottom**: 48px
- **Padding Bottom**: 48px
- **Border Bottom**: 1px solid rgba(255, 255, 255, 0.1)

#### Column 1: Logo & Company Info

**Container**:
- **Display**: Flex, flex-direction column
- **Gap**: 16px

**Logo**
- **Icon + Text**: ReachNova
- **Typography**: 20px Bold, White
- **Icon Color**: Primary Blue to Secondary Green gradient

**Description**
- **Typography**: 14px Regular
- **Color**: rgba(255, 255, 255, 0.7)
- **Line Height**: 1.6
- **Max Width**: 200px

**Social Icons Container**
- **Display**: Flex, gap 12px
- **Margin Top**: 12px

**Individual Social Icon**
- **Size**: 36px x 36px
- **Border Radius**: full (9999px)
- **Background**: rgba(255, 255, 255, 0.1)
- **Display**: Flex, align-items center, justify-content center
- **Icon Size**: 18px
- **Icon Color**: White
- **Transition**: 200ms ease-out
- **Hover State**:
  - Background: Primary Blue
  - Transform: translateY(-2px)

**Social Links**: Twitter, Facebook, LinkedIn, Instagram

#### Column 2-5: Footer Links

**Container** (each column):
- **Display**: Flex, flex-direction column
- **Gap**: 12px

**Column Title**
- **Typography**: 14px Semi-Bold, uppercase
- **Letter Spacing**: 0.5px
- **Color**: White
- **Margin Bottom**: 4px

**Footer Links**
- **Typography**: 14px Regular
- **Color**: rgba(255, 255, 255, 0.7)
- **Text Decoration**: None
- **Cursor**: Pointer
- **Transition**: 150ms ease-out
- **Hover State**:
  - Color: White
  - Text Decoration**: Underline

### Column 2: Product
- **Links**: Features, Campaigns, Pricing, Security, API

### Column 3: Resources
- **Links**: Blog, Documentation, Help Center, Status Page, Roadmap

### Column 4: Company
- **Links**: About Us, Careers, Press, Partners, Contact

### Column 5: Legal
- **Links**: Privacy Policy, Terms of Service, Cookie Policy, Compliance

### Newsletter Section (Mobile visible above, Desktop in footer)

**Container**:
- **Display**: Flex, flex-direction column
- **Gap**: 8px
- **Max Width**: 280px

**Title**
- **Typography**: 14px Semi-Bold, uppercase
- **Color**: White
- **Margin Bottom**: 4px

**Description**
- **Typography**: 13px Regular
- **Color**: rgba(255, 255, 255, 0.7)

**Email Input**
- **Background**: rgba(255, 255, 255, 0.1)
- **Border**: 1px solid rgba(255, 255, 255, 0.2)
- **Border Radius**: lg (12px)
- **Padding**: 10px 14px
- **Typography**: 14px Regular
- **Color**: White
- **Placeholder Color**: rgba(255, 255, 255, 0.5)
- **Focus**:
  - Border Color: Primary Blue
  - Background: rgba(255, 255, 255, 0.15)

**Subscribe Button**
- **Background**: Primary Blue
- **Text**: "Subscribe"
- **Typography**: 14px Semi-Bold, White
- **Padding**: 10px 16px
- **Border Radius**: lg (12px)
- **Border**: None
- **Cursor**: Pointer
- **Hover State**:
  - Background: #1D4ED8
  - Transform: translateY(-1px)
- **Transition**: 150ms ease-out

### Footer Bottom

**Container**:
- **Display**: Flex, justify-content space-between
- **Align Items**: Center
- **Gap**: 24px
- **Max Width**: 1280px (centered)
- **Flex Wrap**: Wrap

**Copyright Text**
- **Typography**: 14px Regular
- **Color**: rgba(255, 255, 255, 0.6)
- **Content**: "© 2024 ReachNova. All rights reserved."

**Payment Methods** (optional display)
- **Display**: Flex, gap 8px
- **Icons**: Visa, Mastercard, UPI, etc.
- **Size**: 24px x 16px
- **Opacity**: 0.6

## Responsive Behavior
- **Desktop**: 5 columns + newsletter inline
- **Tablet**: 3 columns, newsletter moves below
- **Mobile**: 1 column, stacked sections

## Spacing
- **Section Padding**: 80px top/bottom, 24px horizontal
- **Column Gap**: 40px (desktop), 32px (tablet)
- **Link Gap**: 12px
- **Social Icons Gap**: 12px
- **Footer Bottom Padding**: Top 48px
- **Footer Border Margin Bottom**: 48px

## Colors
- **Background**: Dark Navy (#0F172A)
- **Text**: White, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.6)
- **Links Hover**: White
- **Social Icon Hover**: Primary Blue
- **Input**: rgba(255, 255, 255, 0.1)
- **Button**: Primary Blue

## Icons (Lucide React)
- **Twitter**: `Twitter` (18px)
- **Facebook**: `Facebook` (18px)
- **LinkedIn**: `Linkedin` (18px)
- **Instagram**: `Instagram` (18px)
- **Arrow Right**: In buttons/links

## Animations
1. **Link Hover**: Underline slide animation (150ms)
2. **Social Icon Hover**:
   - Background change to Primary Blue
   - Transform translateY(-2px)
   - Duration: 200ms ease-out
3. **Footer Entrance**: Fade in (600ms)

## Accessibility
- **Semantic**: `<footer>` with proper heading hierarchy
- **Links**: All links have descriptive text
- **Color Contrast**: WCAG AAA (white on dark navy)
- **Focus States**: Visible outline on interactive elements
- **Newsletter Form**: Proper `<input>` and `<button>` semantic HTML

---

## Responsive Breakpoints

```css
/* Desktop */
@media (min-width: 1280px) {
  --max-width: 1280px;
  --spacing-lg: 80px;
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  --max-width: 768px;
  --spacing-lg: 64px;
}

/* Mobile */
@media (max-width: 767px) {
  --max-width: 100%;
  --spacing-lg: 48px;
  /* Single column layouts for all grids */
}

/* Large Desktop */
@media (min-width: 1920px) {
  --max-width: 1536px;
}

/* Small Mobile */
@media (max-width: 480px) {
  --spacing-lg: 32px;
  /* Further optimizations */
}
```

---

## Icon Recommendations (Lucide React)

### Navigation & UI
- `Menu`, `X`, `ChevronRight`, `ArrowRight`, `Search`, `Bell`, `User`

### Content Icons
- `Zap`, `Heart`, `Leaf`, `BookOpen`, `AlertCircle`, `Paw`, `Droplet`, `Users`
- `Building2`, `MapPin`, `Rocket`, `Trophy`, `Target`, `Brain`, `BarChart3`
- `Star`, `Quote2`, `Play`, `Megaphone`

### Social Media
- `Twitter`, `Facebook`, `Linkedin`, `Instagram`, `Mail`

### General
- `Check`, `AlertTriangle`, `Info`, `HelpCircle`, `Settings`, `LogOut`

---

## Animation Framework (Framer Motion Recommendations)

```javascript
// Common animation presets

// Fade In + Slide Up
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

// Staggered Children
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Scale + Hover
const scaleHover = {
  initial: { scale: 1 },
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: { type: "spring", stiffness: 300 }
};

// Floating Animation
const floating = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 3, repeat: Infinity }
  }
};

// Counter Animation (use react-countup library)
// Triggers on scroll into view with Intersection Observer
```

---

## Accessibility Compliance

### WCAG 2.1 Level AA Compliance

✅ **Color Contrast**
- Minimum 4.5:1 for normal text
- Minimum 3:1 for large text
- All tested with contrast checker tools

✅ **Keyboard Navigation**
- All interactive elements accessible via Tab
- Focus indicators visible (2px outline)
- Logical tab order throughout page

✅ **Semantic HTML**
- Proper heading hierarchy (H1 → H6)
- `<button>` tags for clickable elements
- `<section>`, `<article>`, `<footer>` landmarks
- `<form>` for input sections

✅ **ARIA Labels**
- Screen reader text for icon-only buttons
- Live regions for dynamic content (statistics)
- Proper `aria-label`, `aria-labelledby`, `aria-describedby`

✅ **Motion & Animation**
- Respects `prefers-reduced-motion` media query
- No auto-playing videos
- No flashing content (>3Hz)

✅ **Alternative Text**
- All images have descriptive alt text
- SVG icons have aria-labels
- Decorative images marked as such

✅ **Mobile Accessibility**
- Touch targets minimum 48x48px
- Readable without horizontal scroll
- Proper viewport meta tag

---

## Performance Optimization Tips

1. **Image Optimization**
   - WebP format with PNG fallback
   - Lazy loading for below-fold images
   - Responsive images with srcset

2. **Animation Performance**
   - Use `transform` and `opacity` for smooth animations
   - Avoid animating `width`, `height`, `left`, `right`
   - Use `will-change` CSS property sparingly

3. **Code Splitting**
   - Lazy load heavy components (Testimonials, HowItWorks)
   - Intersection Observer for animations triggered on scroll

4. **CSS Optimization**
   - Minimal custom CSS (leverage Tailwind)
   - CSS-in-JS only for dynamic styles
   - Critical CSS inlined

---

## Final Component Hierarchy Summary

```
<LandingPage>
  ├── <Navbar>
  │   ├── Logo
  │   ├── NavLinks
  │   ├── AuthButtons
  │   └── MobileMenu
  │
  ├── <Hero>
  │   ├── Headline
  │   ├── Subheadline
  │   ├── SearchBar
  │   ├── CTAButtons
  │   ├── TrustIndicators
  │   └── Illustration
  │
  ├── <TrustedBy>
  │   ├── Header
  │   └── LogoGrid
  │
  ├── <FeaturedCampaigns>
  │   ├── SectionHeader
  │   ├── CampaignCard (×3)
  │   │   ├── Image
  │   │   ├── Badge
  │   │   ├── Title
  │   │   ├── Stats
  │   │   └── JoinButton
  │   └── ViewAllButton
  │
  ├── <Categories>
  │   ├── SectionHeader
  │   └── CategoryCard (×8)
  │       ├── Icon
  │       ├── Title
  │       └── Count
  │
  ├── <HowItWorks>
  │   ├── SectionHeader
  │   ├── StepCard (×4)
  │   │   ├── StepNumber
  │   │   ├── Icon
  │   │   ├── Title
  │   │   └── Description
  │   └── ConnectorLines
  │
  ├── <AIFeatures>
  │   ├── SectionHeader
  │   └── FeatureCard (×4)
  │       ├── Icon
  │       ├── Title
  │       ├── Description
  │       └── LearnMore Link
  │
  ├── <Statistics>
  │   ├── SectionHeader
  │   └── StatCard (×4)
  │       ├── Icon
  │       ├── Counter
  │       └── Label
  │
  ├── <Testimonials>
  │   ├── SectionHeader
  │   └── TestimonialCard (×3)
  │       ├── Quote
  │       ├── Stars
  │       ├── Avatar
  │       └── Author
  │
  ├── <CTABanner>
  │   ├── CTACard (Volunteer)
  │   └── CTACard (Organization)
  │
  └── <Footer>
      ├── FooterColumn (×5)
      │   ├── Logo
      │   ├── Links
      │   └── SocialIcons
      └── CopyrightSection
```

---

## Design Tokens Summary

```javascript
// Design Tokens (for CSS variables or styled-components)

const tokens = {
  colors: {
    primary: "#2563EB",
    secondary: "#22C55E",
    accent: "#F59E0B",
    background: "#F8FAFC",
    dark: "#0F172A",
    white: "#FFFFFF",
    gray: {
      50: "#F9FAFB",
      100: "#F3F4F6",
      400: "#9CA3AF",
      600: "#4B5563",
      900: "#111827"
    }
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
    "3xl": "64px",
    "4xl": "80px",
    "5xl": "96px"
  },
  borderRadius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    "2xl": "24px",
    full: "9999px"
  },
  shadows: {
    sm: "0 2px 8px rgba(15, 23, 42, 0.08)",
    md: "0 8px 24px rgba(15, 23, 42, 0.12)",
    lg: "0 20px 48px rgba(15, 23, 42, 0.15)"
  },
  typography: {
    h1: { size: "56px", weight: 700, lineHeight: "67px" },
    h2: { size: "44px", weight: 700, lineHeight: "54px" },
    h3: { size: "32px", weight: 700, lineHeight: "40px" },
    body: { size: "16px", weight: 400, lineHeight: "24px" }
  }
};
```

---

## Next Steps for Development

1. **Create React Components** based on this design specification
2. **Set up Tailwind CSS** with custom theme configuration
3. **Implement Framer Motion** for animations
4. **Use Lucide React** for all icons
5. **Test Accessibility** using axe DevTools and WAVE
6. **Optimize Images** and implement lazy loading
7. **Add SEO Meta Tags** for each section
8. **Test Responsive Design** across devices
9. **Performance Testing** with Lighthouse
10. **User Testing** with real users on different devices

---

**Document Complete** ✅  
This specification is detailed enough for direct implementation in React + Tailwind CSS without redesign.
