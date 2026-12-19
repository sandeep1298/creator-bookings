# Creators.app — login & bookings (Figma → Next.js)

A working build of a Figma design: the creator sign-in and onboarding flow, and the Bookings dashboard.
Built with the Next.js App Router, TypeScript and CSS Modules. There is no backend: login, OTP, uploads and saving are mocked.

## Requirements

- Node.js 20.9 or later
- npm

## Setup and run

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build and lint:

```bash
npm run build
npm start            # serves the production build on http://localhost:3000
npm run lint
```

## Routes

| Route | Screen |
|---|---|
| `/` | Landing page (lo-fi) |
| `/login`, `/login/phone` | Sign in or sign up (email / mobile) |
| `/login/password`, `/login/create-password` | Existing account / new account |
| `/login/check-inbox`, `/login/reset-password` | Forgot password |
| `/login/verify` | OTP verification |
| `/onboarding/profile` | Complete your profile (+ crop photo) |
| `/onboarding/website` | Here's your website (preview + customise) |
| `/bookings/get-started` | Bookings first-time intro |
| `/bookings` | Bookings home: requests, side panel, decline modal, upcoming calls |
| `/bookings/availability` | Availability & pricing |
| `/home` | Home (placeholder dashboard) |

A mock can't wait for a real call time, so the time-based states open with a URL parameter:

| URL | State |
|---|---|
| `/bookings?call=soon` | Join window open (10 min before) |
| `/bookings?call=live` | Call has started (Join now) |
| `/home?notify=soon` (or any dashboard page) | "Starts in 10 min" notification |
| `/home?notify=live` | "Live now" notification |

## Test data (mock)

| What | Value |
|---|---|
| Existing account (→ "Enter your password") | `aanya@example.com` |
| Password for that account | `Creator@123` (anything else shows "Incorrect password") |
| New account | any other valid email → "Create a password" (8+ chars with a letter, a number and a symbol) |
| Phone sign-in | any Indian mobile number, e.g. `+91 98765 43210` |
| OTP code | `123456` (anything else shows "That code didn't match") |
| Taken username | `mayachen` (shows "This username is already taken" + suggestions) |
| Profile photo | PNG or JPG under 5 MB. Larger or other files show the "too large" error. Saving while offline shows "Upload failed". |

## Project layout

```
src/app/          one route per screen
src/components/   auth/, profile/, website/, dashboard/, bookings/, availability/, ui/, icons/
src/lib/          mock data, app state, validation, useDialog
src/styles/       tokens.css (design tokens as CSS variables)
public/           icons and images exported from Figma
```

## Architecture

- **Shared building blocks (`src/components/ui/`, `src/lib/`)**
  - `Icon`: the one decorative-icon component.
  - `Button`, `TextField`, `CeilText`.
  - `Toast`: times itself and pauses while hovered or focused.
  - `Announcer`: one polite live region for status messages.
  - `lazyOverlay`: code-splits a dialog, panel or popover with its own Suspense boundary, and preloads it when the browser is idle.
  - `useDialog` (`src/lib/use-dialog.ts`): one implementation of dialog behaviour. It moves focus in, keeps Tab inside modals, makes the page behind inert and locks its scroll. Escape closes the topmost dialog only, and focus returns to the opener. It is used by every modal, the side panel and every popover.
- **Single responsibility**
  - Availability is split into:
    - `useAvailabilityStore`: state, saving, storage and named edit actions;
    - `useUnsavedGuard`: the leave and reload guard;
    - `WeeklyHours`, `TimeEditor`, `CopyPopover`, `SideCards`, `BookingLinkBar` and `UnsavedModal`: UI only;
    - `Availability`: composes the page.
  - Bookings keeps the page in `BookingsHome`, and the overlays in `RequestPanel`, `DeclineModal` and `CancelAllMenu`.
- **Design tokens:** every colour, hover state and motion value is a CSS variable in `src/styles/tokens.css`. Components contain no hex colours. The only colours in code are data: the website colour choices, avatar backgrounds in the mock data, and the canvas fill for the cropped photo.
- **Code splitting**
  - Each route is its own chunk.
  - Dialogs and panels load on first open (or when the browser is idle).
  - The website-preview fonts load only on that page.
  - Next.js prefetches linked routes in production.
- **Accessibility (WCAG 2.2 AA)**
  - Semantic landmarks and headings.
  - Labelled controls, with each visible label contained in its accessible name.
  - Native selects for the booking rules.
  - ARIA tabs with arrow keys.
  - A listbox with arrow keys and a single Tab stop for the time picker.
  - Live announcements for toasts and "link copied".
  - Visible focus rings, 44px touch targets on touch screens, and reduced motion respected. 
