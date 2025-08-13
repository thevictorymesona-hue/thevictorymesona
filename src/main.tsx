import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { NewNavbar } from "./layout/newNavbar.tsx";
import SubNavbar from "./layout/newSubNavbar.tsx";
import GuideDialog from "@/components/GuideDialog"; // adjust to your path
import { Helmet, HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
   <HelmetProvider>
    <BrowserRouter>
    <Helmet>
  <title>Victory Mesona | Strategic Business Leader & Impact Innovator</title>
  <meta
    name="description"
    content="Explore the portfolio of Victory Mesona, a strategic business leader with 7+ years of experience in growth strategy, project leadership, and social impact across sectors."
  />
  <meta
    name="keywords"
    content="Victory Mesona, business strategy, leadership, social impact, project management, entrepreneurship, growth strategy"
  />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Victory Mesona | Strategic Business Leader & Impact Innovator" />
  <meta
    property="og:description"
    content="Discover Victory Mesona’s impactful leadership journey and innovative projects in business development, strategy, and social change."
  />
  <meta property="og:url" content="https://victorymesona-portfolio.vercel.app/" />
  <meta property="og:image" content="https://victorymesona-portfolio.vercel.app/og-image.png" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Victory Mesona | Strategic Business Leader & Impact Innovator" />
  <meta
    name="twitter:description"
    content="Explore Victory Mesona’s leadership and innovation in business strategy, social impact, and project management."
  />
  <meta name="twitter:image" content="https://victorymesona-portfolio.vercel.app/og-public/9T2A1657.jpg" />
</Helmet>
      <NewNavbar />
      <div className="bg-[#2B2A6B] ">
        <SubNavbar />
      </div>
            <GuideDialog />
      <App />
    </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
