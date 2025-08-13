import { Helmet } from "react-helmet-async";
import MarqueeBanner from "@/components/movingText";
import PartnersPage from "@/components/partners_page";
import TestimonialImpactSection from "@/components/TestimonialImpactSection";
import CTASection from "@/components/cta";
import AboutSection from "@/components/aboutSection";
import { NewHeroPage } from "@/components/newHeroPage";
import VictoryAsWho from "@/components/VictoryAsWho";
//import { NewNavbar } from "@/layout/newNavbar";
import { CoreCompetencies } from "@/components/core_competencies";
//import SubNavbar from "@/layout/newSubNavbar";

const HomePage = () => {
  return (
    <>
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
          content="https://media.licdn.com/dms/image/v2/D4D03AQHcAW1tISXY6A/profile-displayphoto-shrink_800_800/B4DZSTD3hUHIAc-/0/1737634053496?e=1758153600&v=beta&t=R6I05KkCfoMPuOorgzFzshMlhzGzzkMcxmqHm7CON84"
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

      <div className="relative">
        <NewHeroPage />
      </div>
      {/* <HeroSection /> */}
      <section id="about">
        <AboutSection />
      </section>
      <div className="md:mt-16">
        <VictoryAsWho />
      </div>
      <div id="partnerships">
        <PartnersPage />
      </div>
      <section id="value-proposition" className="bg-[#2B2A6B]">
        <MarqueeBanner />
      </section>

      <div id="testimonials">
        <TestimonialImpactSection />
      </div>

      <section id="awards">
        <CoreCompetencies />
      </section>

      <CTASection />
    </>
  );
};

export default HomePage;
