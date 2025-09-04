# Financial Dashboard (Next.js 14 + Tailwind + Recharts + PDF + Capacitor)

A fully responsive financial dashboard built with Next.js App Router. Includes mock APIs, charts, dark mode, PDF export, and Capacitor wrapper for Android/iOS.

## Features
- Top nav with product menu
- AUM & SIP metric cards with MoM delta and View Report buttons
- Time range filters (3, 7, 10, 30 days) that refetch mock data
- Stat cards (Purchases, Redemptions, Rejected, SIP Rejections, New SIP)
- Charts: Clients (bubble), SIP Business (bar+line), Monthly MIS (multi-line)
- Dark mode toggle (persists to localStorage)
- PDF export of the dashboard using html2canvas + jsPDF
- Capacitor configuration for Android/iOS

## Tech
Next.js 14, Tailwind CSS, Recharts, TypeScript, Capacitor

## Getting Started
```bash
# 1. Install deps
npm i

# 2. Run dev
npm run dev

# Open http://localhost:3000
```

## Build for Web
```bash
npm run build
npm start
```

## Export PDF
Click **Download PDF** on the dashboard. The captured layout mirrors what you see on screen.

## Android/iOS (Capacitor)
> Requires Android Studio / Xcode.
```bash
# Build static site
npx next build && npx next export

# Sync Capacitor and add platforms
npx cap sync
npx cap add android
npx cap add ios

# Open IDEs
npx cap open android
npx cap open ios
```

Ensure `server` settings in `capacitor.config.ts` match your needs. For live reload you can configure the `server.url` during development, or ship the exported `out` directory for production.

## Project Structure
```
app/
  api/overview/route.ts
  api/stats/route.ts
  api/charts/{clients,sip,mis}/route.ts
  layout.tsx
  page.tsx
components/
  Navbar.tsx
  MetricCard.tsx
  StatCard.tsx
  TimeRange.tsx
  PdfButton.tsx
  charts/{ClientsBubble,SipBusinessChart,MonthlyMisChart}.tsx
lib/api.ts
public/
tailwind.config.ts
postcss.config.js
capacitor.config.ts
```
