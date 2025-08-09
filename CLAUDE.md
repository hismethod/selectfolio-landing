# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SelectFolio is an AI-powered wedding photo curation landing page built with Next.js and Framer Motion. This is a hypothesis validation project focused on collecting email waitlist signups from two target audiences: B2C (newlyweds) and B2B (photo studios).

## Key Commands

```bash
# Development with Turbopack
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint
```

## Architecture Overview

### Core Technology Stack
- **Framework**: Next.js 15.4.5 with React 19
- **Styling**: Tailwind CSS v4 with tw-animate-css
- **Animation**: Framer Motion for scroll-based interactions
- **Font**: Pretendard Variable font
- **Package Manager**: pnpm (required)

### Project Structure

The project follows Next.js App Router conventions with a focus on interactive storytelling:

1. **Main Page Flow** (`src/app/page.tsx`):
   - Section 1: Reality Check - Direct, empathetic messaging
   - Section 2: The Chaos - PhotoCloud interactive experience (400vh scroll)
   - Section 3: The Solution - 3-step AI solution process
   - Section 4: Call to Action - Waitlist form

2. **Key Components**:
   - `PhotoCloud`: Core interactive component showing scattered photos that organize on scroll
   - `WaitlistForm`: Email collection form with B2C/B2B user type selection

3. **API Route** (`src/app/api/waitlist/route.ts`):
   - POST: Collects email and user type (in-memory storage for MVP)
   - GET: Admin endpoint to view waitlist (requires ADMIN_API_KEY)

### Animation System

The project heavily relies on scroll-based animations using Framer Motion's `useScroll` and `useTransform`:

- ScrollYProgress ranges from 0 to 1 as user scrolls
- PhotoCloud animations span multiple scroll segments for extended experience
- Text elements have carefully timed opacity transitions for readability

### Design Philosophy

Recent updates focus on:
- Direct, empathetic messaging over abstract emotional appeals
- Emphasizing practical value (time/cost savings) over AI technology
- Extended "overwhelming" experience with 150+ photos in PhotoCloud
- Clear 3-step solution visualization

### Performance Considerations

- PhotoCloud renders 150 photos on desktop, 80 on mobile
- GPU acceleration enabled with `transform: translate3d(0, 0, 0)`
- Responsive detection with resize event listener
- Memoized calculations for animation values

## Important Implementation Details

### PhotoCloud Scroll Ranges
- 0.1-0.3: Photos appear with random scatter
- 0.3-0.5: Maximum dispersion for overwhelming effect
- 0.5-0.8: Gradual grouping begins
- 0.8-1.0: Fully organized state with best picks highlighted

### Message Tone
The project intentionally uses direct, problem-focused messaging:
- "결혼식 치르시느라 고생하셨습니다" (acknowledging the effort)
- "참 쉽죠?" with shake animation (ironic tone)
- No AI/product name emphasis, focus on solving real problems

### Waitlist API Response Format
```json
{
  "message": "성공적으로 등록되었습니다.",
  "data": {
    "email": "user@example.com",
    "userType": "B2C" | "B2B",
    "registeredAt": "ISO 8601 timestamp"
  }
}
```