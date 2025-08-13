import React from "react";
import { motion } from "framer-motion";
import { Circle } from "lucide-react";

export const VictoryAsCatalyst: React.FC = () => {
  const valuePropositions = [
    {
      title: "Scaling 50+ Businesses Across Africa",
      description:
        'Through <a href="https://growthpadi.com" target="_blank" class="text-[#FBB516] underline">Growth Padi</a>, Victory has helped over 50 African businesses achieve sustainable growth and operational excellence.',
    },
    {
      title: "Training the Next Generation of Growth Experts",
      description:
        'Victory has trained 10+ growth leaders, with <a href="https://www.linkedin.com/posts/victorymesona" target="_blank" class="text-[#FBB516] underline">testimonials on LinkedIn</a> showcasing real-world success stories.',
    },
    {
      title: "Building Africa’s Largest AI-Powered Growth Engine",
      description:
        'At <a href="https://scalepadi.com" target="_blank" class="text-[#FBB516] underline">ScalePadi</a>, Victory is spearheading an AI-driven platform transforming how African businesses grow and scale.',
    },
    {
      title: "Convener of the Growth Africa Summit",
      description:
        'Victory brings together top thinkers, doers, and builders through the <a href="https://africagrowthsummit.com" target="_blank" class="text-[#FBB516] underline">Africa Growth Summit</a> to shape the continent’s innovation future.',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16 md:py-24 bg-[#2B2A6B]">
      {/* Timeline Dots */}
      <motion.div
        className="flex flex-wrap md:flex-nowrap md:items-center justify-between w-full max-w-4xl mx-auto mb-12 relative"
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "100%", opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="absolute left-0 right-0 h-px bg-gray-300 z-0"></div>
        {valuePropositions.map((_, index) => (
          <motion.div
            key={index}
            className="relative z-10 bg-white p-2 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.3 + 0.5, duration: 0.5 }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <Circle className="h-4 w-4 text-gray-900 fill-gray-900" />
          </motion.div>
        ))}
      </motion.div>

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
            <p className="text-lg text-gray-300 leading-relaxed text-justify">
              Victory's passion for growth is evident in her ability to lift young people from zero to mastery, particularly those in and aspiring to be in the business development and growth careers. Through direct mentoring across multiple organizations like Hult Prize, Light and Skills AIESEC, and also individuals within The Victory Mesona Circle (TVM Circle), her uncanny ability to share expertise in relatable terms and guide with intention distinctively stands out.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed text-justify">
              As a keynote speaker at different key events like the USPF Hackathon organized by the Ministry of Communications and Technology, Asia Pacific Leadership Summit Cambodia, Middle East and Africa Leadership Summit in Abuja, amongst others, Victory takes the audience on a self-reflective journey and shares her insights on business growth, leadership, economic and youth development in a way that inspires clear action.
            </p>
          </div>

          <img
            src="/IMG_20230505_082811_303.webp"
            alt="Victory Mesona speaking"
            className="w-full max-w-md mx-auto rounded-md"
            style={{
              filter:
                "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
            }}
          />
        </div>
      </motion.div>

      {/* Testimonial and CTA Section */}
      <motion.div
        className="max-w-4xl mx-auto mt-16 md:mt-24 text-center space-y-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div>
          <blockquote className="text-xl md:text-2xl italic text-gray-300 mb-4">
            "Victory’s mentorship goes beyond just advice—she inspires real transformation in the lives of those she guides."
          </blockquote>
          <p className="text-lg text-gray-200">
            CTA: Looking for a mentor to accelerate your career? Join a TVM circle today!{" "}
            <a
              href="https://growthpadi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FBB516] font-bold underline hover:text-yellow-300 transition-colors"
            >
              Visit Growth Padi
            </a>
          </p>
        </div>

        <div>
          <blockquote className="text-xl md:text-2xl italic text-gray-300 mb-4">
            "Victory’s words ignite action. She has the rare ability to communicate complex concepts in a way that resonates with everyone."
          </blockquote>
          <p className="text-lg text-gray-200">
            Looking for a speaker to give your audience a transformational experience that simplifies action? Book Victory for your next event:{" "}
            <a
              href="https://growthpadi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FBB516] font-bold underline hover:text-yellow-300 transition-colors"
            >
              Visit Growth Padi
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
};
