
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.2,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 50 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.6, ease: "easeOut" },
//   },
// };

// interface ValueCardProps {
//   title: string;
//   description: string;
// }

// const ValueCard: React.FC<ValueCardProps> = ({ title, description }) => {
//   return (
//     <motion.div
//       className="text-center md:text-left p-6"
//       variants={itemVariants}
//     >
//       <h3 className="md:text-3xl text-2xl font-bold text-gray-900 mb-4 leading-tight">
//         {title}
//       </h3>
//       <p
//         className="text-base text-justify text-gray-600 leading-relaxed"
//         dangerouslySetInnerHTML={{ __html: description }}
//       />
//     </motion.div>
//   );
// };
// components/ValuePropositionSection.tsx
import React from "react";
import { motion } from "framer-motion";
import { Circle } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

interface ValueCardProps {
  title: string;
  description: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ title, description }) => {
  return (
    <motion.div
      className="text-center md:text-left p-6"
      variants={itemVariants}
    >
      <h3 className="md:text-3xl text-2xl font-bold text-gray-300 md:mb-8 mb-4 leading-tight">
        {title}
      </h3>
      <p
        className="text-base  text-gray-400 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </motion.div>
  );
};

export const ValuePropositionSection: React.FC = () => {
  const valuePropositions = [
    {
      title: "Scaling 50+ Businesses Across Africa",
      description:
        'Through <a href="https://growthpadi.com" target="_blank" class="text-[#FBB516] underline">Growth Padi</a>, Victory has helped over 50 African businesses achieve sustainable growth and operational excellence.',
    },
    {
      title: "Training the Next Generation of Growth Experts",
      description:
        'Victory has trained 10+ growth leaders, with <a href="https://www.linkedin.com/in/vicky-m-businessgrowth/" target="_blank" class="text-[#FBB516] underline">testimonials on LinkedIn</a> showcasing real-world success stories.',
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
    <section className="mt-12 md:mx-auto md:px-0 px-4 py-16 md:py-24 bg-[#2B2A6B]">
      {/* Timeline Dots */}
      <motion.div
        className="flex md:items-center justify-between w-full md:mx-auto mb-12 relative"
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

      {/* Introductory Text */}
      <motion.div
        className="max-w-6xl mx-auto mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="md:flex items-center text-center md:text-left mb-8">
          <div className="max-w-sm md:mr-8 md:ml-6">
            <h2 className="md:text-4xl text-3xl font-extrabold text-[#FBB516] mb-4">
              TVM - Award Winning Founder/CEO
            </h2>
            <p className="text-justify text-lg text-gray-300 leading-relaxed">
              Victory Mesona is the visionary Founder and CEO of Growth Padi, a
              business growth hub empowering African businesses to scale through
              tailored growth strategies, providing Growth as a Service and
              facilitating operational excellence.
            </p>
         
          </div>
          
          <img
            src="/IMG_20230505_082811_303.webp"
            className="md:max-w-xl md:max-h-1/2  "
            style={{
                      filter:
                        " grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
                    }}
          ></img>
          
        </div>
        <h3 className="md:text-left md:ml-6 text-center  text-3xl font-semibold text-[#FBB516] md:mt-6 mt-12 underline">
          Key Services Provided
        </h3>
       
      </motion.div>

      {/* Value Proposition Cards */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {valuePropositions.map((prop, index) => (
                <ValueCard
                  key={index}
                  title={prop.title}
                  description={prop.description}
                />
              ))}
            </motion.div>

      {/* Testimonial and CTA Section */}
      <motion.div
        className="max-w-4xl mx-auto mt-16 md:mt-24 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <blockquote className="text-xl md:text-2xl italic text-gray-300 mb-6">
          "Victory and the Growth Padi team took our startup from concept to
          reality. Their coaching and business expertise were instrumental in
          our success."
        </blockquote>
        <p className="text-lg text-gray-200 mt-8">
          Join the Growth Padi community and let’s transform your vision into
          reality!{' '}
          <a href="https://growthpadi.com" target="_blank" rel="noopener noreferrer" className="text-[#FBB516] font-bold underline hover:text-yellow-300 transition-colors">
            Visit Growth Padi
          </a>
        </p>
      </motion.div>
    </section>
  );
};
