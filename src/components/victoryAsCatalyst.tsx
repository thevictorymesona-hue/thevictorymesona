import React from "react";
import { motion } from "framer-motion";
//import { Circle } from "lucide-react";

export const VictoryAsCatalyst: React.FC = () => {
  // const valuePropositions = [
  //   {
  //     title: "Scaling 50+ Businesses Across Africa",
  //     description:
  //       'Through <a href="https://growthpadi.com" target="_blank" class="text-[#FBB516] underline">Growth Padi</a>, Victory has helped over 50 African businesses achieve sustainable growth and operational excellence.',
  //   },
  //   {
  //     title: "Training the Next Generation of Growth Experts",
  //     description:
  //       'Victory has trained 10+ growth leaders, with <a href="https://www.linkedin.com/posts/victorymesona" target="_blank" class="text-[#FBB516] underline">testimonials on LinkedIn</a> showcasing real-world success stories.',
  //   },
  //   {
  //     title: "Building Africa’s Largest AI-Powered Growth Engine",
  //     description:
  //       'At <a href="https://scalepadi.com" target="_blank" class="text-[#FBB516] underline">ScalePadi</a>, Victory is spearheading an AI-driven platform transforming how African businesses grow and scale.',
  //   },
  //   {
  //     title: "Convener of the Growth Africa Summit",
  //     description:
  //       'Victory brings together top thinkers, doers, and builders through the <a href="https://africagrowthsummit.com" target="_blank" class="text-[#FBB516] underline">Africa Growth Summit</a> to shape the continent’s innovation future.',
  //   },
  // ];

  return (
    <section className="container mx-auto px-4 py-16 mt-10 md:py-24 bg-[#2B2A6B]">

      {/* Introductory Text + Image */}
      <motion.div
        className="max-w-6xl mx-auto mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 text-center md:text-left">
          <div className="max-w-2xl space-y-6">
            <h2 className="md:text-4xl text-3xl font-extrabold text-[#FBB516]">
              TVM - The Catalyst
            </h2>
             <img
            src="/IMG_20230505_082811_303.webp"
            alt="Victory Mesona speaking"
            className="md:hidden block w-full max-w-md mx-auto rounded-md"
            style={{
              filter:
                "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
            }}
          />
            <p className="text-lg text-gray-300 md:leading-relaxed md:text-justify text-left">
              Victory's passion for growth is evident in her ability to lift
              young people from zero to mastery, particularly those in and
              aspiring to be in the business development and growth careers.
              Through direct mentoring across multiple organizations like Hult
              Prize, Light and Skills, AIESEC, and also individuals within The
              Victory Mesona Circle (TVM Circle), her uncanny ability to share
              expertise in relatable terms and guide with intention
              distinctively stands out.
            </p>
            <p className="text-lg text-gray-300 md:leading-relaxed md:text-justify text-left">
              As a keynote speaker at different key events like the USPF
              Hackathon organized by the Ministry of Communications and
              Technology, Asia Pacific Leadership Summit Cambodia, Middle East
              and Africa Leadership Summit in Abuja, amongst others, Victory
              takes the audience on a self-reflective journey and shares her
              insights on business growth, leadership, economic and youth
              development in a way that inspires clear action.
            </p>
          </div>

          <img
            src="/IMG_20230505_082811_303.webp"
            alt="Victory Mesona speaking"
            className="md:block hidden w-full max-w-md mx-auto rounded-md"
            style={{
              filter:
                "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
            }}
          />
        </div>
      </motion.div>

{/* Testimonial and CTA Section */}
<motion.div
  className="max-w-4xl mx-auto mt-16 md:mt-24 text-center space-y-16"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.5 }}
  viewport={{ once: true, amount: 0.5 }}
>
  {/* Mentorship CTA */}
  <div className="bg-[#1F1E56] rounded-2xl md:p-8 p-4 shadow-xl space-y-6">
    <blockquote className="text-xl md:text-2xl italic text-gray-300">
      "I got into business development at a time when I didn't even know what it was, I just wanted to learn a new skill and stretch my comfort zone. Luckily, I got to learn from the best, Victory. After being on the same team in AIESEC, I also worked with her brand, Growth Padi, for more than a year and really solidified my BD skills. Everything I learned and was exposed to while working with her is still a huge part of what I use today. I'll always be grateful for the foundation she gave me and the opportunities to learn and thrive under her leadership."
      - Mayowa Kolawale
    </blockquote>
    <div>
      <p className="text-lg text-gray-200 mb-6">
        Looking for a mentor to accelerate your career?
      </p>
      <a
        href="https://tvmcircle.substack.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-gradient-to-r from-[#2B2A6B] to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
      >
        Join the TVM Circle
      </a>
    </div>
  </div>

  {/* Speaking CTA */}
  <div className="bg-[#1F1E56] rounded-2xl md:p-8 p-4 shadow-xl space-y-6">
    <blockquote className="text-xl md:text-2xl italic text-gray-300">
      "I’ve had the privilege of listening to Victory speak multiple times and I can confidently say she’s an exceptional communicator and an impactful thought leader. Her delivery is authentic, her insights are deeply relatable, and she has a rare ability to translate inspiration into tangible action. Victory doesn’t just motivate you, her words equip you with clarity that lingers long even after her session end."
    - Abimbola Falana </blockquote>
    <div>
      <p className="text-lg text-gray-200 mb-6">
        Want a transformational speaker for your event?
      </p>
      <a
        href="/contact"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-[#FBB516] text-white px-8 py-3 rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
      >
        Book Victory
      </a>
    </div>
  </div>
</motion.div>
    </section>
  );
};
