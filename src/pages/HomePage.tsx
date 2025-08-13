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
          content="Victory Mesona, business growth, growth engineer, African startups, SME scaling, entrepreneurship, business development, project management, Fortune 500 partnerships, Growth Padi, sales growth, leadership, SDGs, African business leader, startup mentor, business strategist, revenue growth expert, scaleup consultant"
        />
        <meta name="author" content="Victory Mesona" />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <link
          rel="canonical"
          href="https://victorymesona-portfolio.vercel.app/"
        />

        <meta http-equiv="Content-Language" content="en" />
        <meta name="geo.region" content="NG-LA" />
        <meta name="geo.placename" content="Lagos" />
        <meta name="geo.position" content="6.5244;3.3792" />
        <meta name="ICBM" content="6.5244, 3.3792" />

        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://victorymesona-portfolio.vercel.app/"
        />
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
          content="https://res.cloudinary.com/dfj3fwa5j/image/upload/v1755099819/tvm_awards_f0q3sw.webp"
        />
        <meta
          property="og:image:secure_url"
          content="https://res.cloudinary.com/dfj3fwa5j/image/upload/v1755099819/tvm_awards_f0q3sw.webp"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Victory Mesona receiving an award for outstanding business growth achievements"
        />
        <meta property="og:site_name" content="Victory Mesona" />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:url"
          content="https://victorymesona-portfolio.vercel.app/"
        />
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
          content="https://res.cloudinary.com/dfj3fwa5j/image/upload/v1755099819/tvm_awards_f0q3sw.webp"
        />
        <meta
          name="twitter:image:alt"
          content="Victory Mesona receiving an award for outstanding business growth achievements"
        />

        <meta property="og:phone_number" content="+2348100819573" />

        <meta name="theme-color" content="#2B2A6B" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <link rel="apple-touch-icon" href="/favicon.ico" />

        <link
          rel="preload"
          as="image"
          href="https://res.cloudinary.com/dfj3fwa5j/image/upload/v1755099819/tvm_awards_f0q3sw.webp"
        />

        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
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
