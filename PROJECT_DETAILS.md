# Karigor Interior — Project Documentation

This document provides a comprehensive overview of the technical migration, the current tech stack, and the project's state as of April 14, 2026.

## 1. Project Overview
Karigor Interior has been transformed from a single-page static HTML website into a full-stack, multi-page **Next.js** application. The migration prioritizes a "Performance First" approach while meticulously preserving the brand's luxury design aesthetic.

## 2. Technical Tech Stack
*   **Framework**: Next.js 16 (App Router)
*   **Language**: JavaScript (ES6+)
*   **Styling**: Vanilla CSS (CSS Variables for Design System)
*   **Fonts**: 
    *   `Cormorant Garamond` (Serif/Headings)
    *   `Jost` (Sans-Serif/Body)
*   **Deployment Target**: Netlify (Fully compatible with Server Actions and ISR)
*   **Key Libraries**:
    *   `next/font`: Automated font optimization and layout shift prevention.
    *   `next/link`: Instant client-side navigation.

## 3. Architecture & Features

### Core Components
*   **Global Layout**: Implements a consistent Header, Footer, and a custom Interactive Cursor across all pages.
*   **Custom Cursor**: A dual-element (`#cursor` & `#cursor-ring`) React component that responds to mouse movement and hover states for interactive elements.
*   **Scroll Animations**: A `ScrollObserver` component using the **Intersection Observer API** to trigger "reveal" animations as users scroll.
*   **Server Actions**: A unified backend logic in `src/app/actions.js` that handles contact form submissions without needing an external API gateway.

### Multi-Page Routing
*   **Homepage (`/`)**: Features the Hero section, a decorative Marquee, Studio Ethos, an 8-item Services matrix, and the primary Contact CTA.
*   **Services (`/services`)**: A dedicated page displaying the complete 8-service matrix with inquiry CTAs to the Contact page.
*   **Contact (`/contact`)**: A unified landing page for inquiries featuring a dynamic contact form, phone numbers, and studio address.
*   **Journal/Blog (`/blogs`)**: 
    *   **Listing Page**: Renders dynamic cards for all articles.
    *   **Dynamic Article Route (`/blogs/[slug]`)**: Uses `generateStaticParams` for pre-rendering blog content with a premium typographic layout.
*   **Projects (`/projects`)**: A CMS-mapped gallery showcasing the studio's portfolio.
*   **Infrastructure (Planned/Mocked)**:
    *   `src/lib/blogs.js`: In-memory data store for blog content.
    *   `src/lib/projects.js`: In-memory data store mimicking a CMS for portfolio data.

## 4. Key Changes & Refinements
1.  **HTML to React Migration**: Decoupled the 1400-line HTML into modular, maintainable components.
2.  **Accessibility Overhaul**: Increased font sizes for Marquee items, Buttons, and Body text to meet modern readability standards.
3.  **Expansion of Services**: Migrated from a simple 3-item list to a detailed 8-category service structure with optimized grid responsiveness.
4.  **Full-Stack Form**: Implemented a comprehensive enquiry form including Name, Email, Phone, Service Dropdown, and Message fields with live status handling (Idle/Sending/Success).

## 5. Current State
*   **Build Status**: Success (`npm run build` verified).
*   **Dev Server**: Active on **Port 3311**.
*   **Hosting Ready**: The code is ready for Git-based deployment on Netlify.
*   **Aesthetics**: 100% parity with the original high-end design, enhanced with smoother React-based transitions.

---
**Lead Developer Note**: The application is now structured to scale. Adding new pages or connecting to a database/CMS can be done within the existing `/src` architecture without breaking the global design language.
