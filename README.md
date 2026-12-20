assets/5852afebc2b1f1bb.png
        /drinks/
                aperitif-spritz.jpg
                belgian-blond.jpg
                belgian-wheat-beer.jpg
                cola.jpg
                fruit-beer.jpg
                house-pilsner.jpg
                port.jpg
                seasonal-draft.jpg
                sparkling-water.jpg
                tonic.jpg
                trappist-dubbel.jpg
                whisky.jpg
        environment/
                event_presentation.jpg
                event_presentation1.jpg
                event_presentation2.jpg
                exterior.jpg
                façade.jpg
                interior_env1.jpg
                interior_env2.jpg
                interior_env3.jpg
                interior_env4.jpg
                interior_env5.jpg
                interior_hero.jpg
        SmallHunger/
                1.2.3..++.12.jpg 
src/
│
├── assets/
│
├── components/
│   ├── Header.tsx
│   └── Footer.tsx
│   └── Home/
│       ├── CafeArtwork.tsx
│       ├── CafeStorySection.tsx
│       ├── CafeReviews.tsx
        ----Experience.tsx  │
        Suggestions/
        ----Hero.tsx
        ----YourMood.tsx
        ----TheMenu.tsx
        ----ComeAndEnjoy.tsx
        Photos/
        ----Hero.tsx
        ----Slider.tsx
        ----Photos.tsx
        AboutUs/
        ----Shorts.tsx
        ----History.tsx
        ContactUs/
        ----Reservation.tsx
        ----ContactUs.tsx
├── pages/
│   ├── Home.tsx
│   ├── Drinks.tsx
│   ├── SmallHunger.tsx
│   ├── Suggestions.tsx
│   ├── Photos.tsx
│   ├── AboutUs.tsx
│   └── ContactUs.tsx
├── data/
│   └── cafe.ts
│   └── cafe.types.ts
│
├── App.tsx
├── main.tsx
└── index.css

// no backend yet

# Café Regina Belgium

A modern, responsive website for Café Regina, located at Grote Markt 15, 9060 Zelzate, Belgium.

The project is designed to give visitors an elegant online experience where they can explore the café, browse its menu, discover photos and find contact information.

**Live Website:** [Add your Vercel URL here]

---

## About the Project

Café Regina is a frontend web development project built with React, TypeScript and Tailwind CSS.

The design combines a warm, traditional café atmosphere with a modern and responsive user interface. Particular attention has been given to typography, colors, imagery, navigation and the overall user experience.

The project is also intended to serve as a foundation for future backend development, including online reservations and an administration panel.

## Features

- Responsive navigation for desktop and mobile devices.
- Home page with an image-based hero section.
- Drinks menu.
- Small Hunger menu.
- Suggestions section.
- Photo gallery.
- About Us page.
- Contact information and location.
- Reservation interface with a multi-step booking flow.
- Custom calendar with date selection.
- Available time-slot selection.
- Guest count and seating preferences.
- Contact details and reservation review.
- Consistent café-inspired visual design.

## Technology Stack

- **React** – UI development.
- **TypeScript** – Type safety and maintainable code.
- **Vite** – Development server and production build tooling.
- **Tailwind CSS** – Styling and responsive layouts.
- **React Router** – Client-side navigation.
- **Git & GitHub** – Version control and source code hosting.
- **Vercel** – Website deployment.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd YOUR_PROJECT_FOLDER
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Status

**Frontend: Implemented**

The website's main frontend pages and reservation interface have been developed.

**Backend: Planned**

The current reservation interface is frontend-only. It does not yet create or store real bookings.

Planned backend functionality includes:

- User and administrator authentication.
- Secure admin dashboard.
- Reservation submission and database storage.
- Reservation management and status updates.
- Email notifications and booking confirmations.
- Form validation and server-side security.

## Future Development

The next stage is to connect the frontend to a backend and database, making the reservation system fully functional and providing administrative tools for managing the café's online bookings.

## Location

**Café Regina**  
Grote Markt 15  
9060 Zelzate  
Belgium

---

*This project is developed as a practical web application and an ongoing learning project, with a focus on frontend development, product building and future full-stack functionality.*