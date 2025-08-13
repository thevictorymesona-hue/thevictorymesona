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
  <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <title>Victory Mesona | Africa's Top Business Growth Engineer</title>
        <meta
          name="description"
          content="Victory Mesona is a dynamic business growth engineer with 6+ years experience scaling startups, empowering SMEs, and delivering high-ticket projects globally. She has collaborated with AWS, Google, WEF, Salesforce, and more, raising over $1M in sales revenue."
        />
        <meta
          name="keywords"
          content="Victory Mesona, business growth, growth engineer, African startups, SME scaling, entrepreneurship, business development, project management, Fortune 500 partnerships, Growth Padi, sales growth, leadership, SDGs"
        />
        <meta name="author" content="Victory Mesona" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://victorymesona.com/" />
        <meta
          property="og:title"
          content="Victory Mesona | Africa's Top Business Growth Engineer"
        />
        <meta
          property="og:description"
          content="Scaling startups, empowering SMEs, and delivering high-ticket projects for global organizations. Over $1M in sales revenue raised."
        />
        <meta
          property="og:image"
          content="https://victorymesona.com/images/victory-mesona-preview.jpg"
        />
        <meta
          property="og:image:alt"
          content="Victory Mesona - Africa's Top Growth Engineer"
        />
        <meta property="og:site_name" content="Victory Mesona" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://victorymesona.com/" />
        <meta
          name="twitter:title"
          content="Victory Mesona | Africa's Top Business Growth Engineer"
        />
        <meta
          name="twitter:description"
          content="Scaling startups, empowering SMEs, and delivering high-ticket projects for global organizations. Over $1M in sales revenue raised."
        />
        <meta
          name="twitter:image"
          content="https://victorymesona.com/images/victory-mesona-preview.jpg"
        />
        <meta
          name="twitter:image:alt"
          content="Victory Mesona - Africa's Top Growth Engineer"
        />

        {/* SEO Extras */}
        <link rel="canonical" href="https://victorymesona.com/" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#ffffff" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.png" type="image/png" />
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
