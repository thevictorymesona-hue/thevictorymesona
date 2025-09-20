# Victory Mesona Portfolio

## Live Site: https://thevictorymesona.com/

A modern portfolio website showcasing the leadership, strategic expertise, and impact-driven projects of Victory Mesona.
Overview

This React + TypeScript site, built with Vite, serves as an interactive portfolio for Victory Mesona—a seasoned business strategist, impact innovator, and project leader. The website highlights key strengths, accomplishments, awards, services, and testimonials in a streamlined, responsive interface.

## Features

    Fully responsive across devices using Tailwind CSS.

    SEO optimized with dynamic meta tags via react-helmet-async.

    Lazy-loaded pages for improved performance with React Suspense.

    Animated transitions powered by Framer Motion for a polished user experience.

    Rich content sections including:

        Strategic leadership highlights

        Value propositions

        Impactful project showcases

        Testimonials and awards recognition

        Resources like books/courses

## Tech Stack
- Category	Technologies / Tools
- Framework	React (TypeScript)
- UI Styling	Tailwind CSS
- Animations	Framer Motion
- SEO	react-helmet-async
- Routing	React Router v6
- Build Tool	Vite
- Hosting	Vercel

## Getting Started

### Clone the repo:

git clone https://github.com/thevictorymesona-hue/thevictorymesona.git
cd thevictorymesona

#### Install dependencies:

- npm install

#### Run the development server:

- npm run dev

Open http://localhost:5173 in your browser to view.

#### Build for production:

- npm run build

#### Deploy builds using npm run serve or push to Vercel.

### Project Structure

The project follows this structure:

/src
├── components/            # Reusable UI components (Navbars, Modals, Sections, etc.)
├── layout/                # Layout wrappers like RootLayout, Navigation components
├── pages/                 # Page components (Home, Contact, NotFound, etc.)
├── assets/                # Images, icons, and static resources
├── App.tsx                # Route definitions with `react-router`
└── main.tsx               # App entry point wrapped with HelmetProvider

### SEO & Social Previews

The site is set up to support unique page-level meta tags using react-helmet-async, with key defaults such as:

    Title: Victory Mesona | Strategic Business Leader & Impact Innovator

    Description: A concise summary showcasing experience in business strategy, growth leadership, and social impact.

    Open Graph & Twitter Metadata: Optimized for a rich presence across social and sharing platforms.

#### Tips & Suggestions

    Add Structured Data (JSON-LD): Enhance discoverability via person schema and portfolio rich snippets.

    Continue Improving Performance: Use image lazy-loading, bundle splitting, and Core Web Vitals optimizations.

    Enable Sitemap & Sitemap Submissions: Consider a static sitemap to boost indexing in search engines.

    Add Contact Interactions: Consider embedding a contact form or CTA links for streamlined outreach.

## License

This project is licensed under the MIT License — see the LICENSE file for details.
Acknowledgments

- Built with React, Vite, Tailwind CSS, and Framer Motion.

- Hosted effortlessly on Vercel.

- Designed to spotlight the dynamic leadership and impact-driven journey of Victory Mesona.