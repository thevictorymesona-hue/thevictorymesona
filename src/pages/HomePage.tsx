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
        <title>Home - Victory Mesona</title>
        <meta
          name="description"
          content="Discover Victory Mesona's strategic leadership, impact projects, and business excellence across 7+ years of proven results."
        />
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
