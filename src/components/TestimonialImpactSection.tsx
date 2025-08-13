import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

const testimonials = [
  {
    name: "Mayowa Kolawole",
    role: "Business Development Professional",
    quote: "I got into business development at a time when I didn't even know what it was, I just wanted to learn a new skill and stretch my comfort zone. Luckily, I got to learn from the best, Victory. After being on the same team in AIESEC, I also worked with her brand, Growth Padi, for more than a year and really solidified my BD skills. Everything I learned and was exposed to while working with her is still a huge part of what I use today. I'll always be grateful for the foundation she gave me and the opportunities to learn and thrive under her leadership."
  },
  {
    name: "Chimenum Welebe",
    role: "Team Member",
    quote: "Victory is the kind of leader who genuinely believes in everyone's potential. She pushes us to learn and grow, even if it's a bit tough sometimes. She works hard and plays even harder (you can never beat her in a team game) and she brings that same energy to the job. She always gives her best and expects the same from us, which keeps us motivated to reach new heights. Plus, she's all about creating chances for young people to shine, especially on the GrowthPadi team. Working with her, you can't help but get better."
  },
  {
    name: "Grace Eche",
    role: "Business Development & Strategy Professional",
    quote: "I would never have realized my potential for Business Development and Strategy without Victory Mesona's guidance. Victory provided me with experiential learning opportunities which have proven invaluable to my growth in business development and strategy, she is an ignition!"
  },
  {
    name: "Afoma Onodingene",
    role: "Business Development Professional",
    quote: "Starting as an entry-level professional in business development can be challenging. Questions like 'What's does sales really mean?' Or 'What are the strategies that actually grow a business?'. Working at Growth Padi under Victory's mentorship provided me with the answers-through hands-on experiences and practical learning. Victory doesn't just teach the theory of growth; she immerses you in the process. She challenges and pushes you to step out of your comfort zone while ensuring you grow both personally and professionally. In a few words, Victory is a badass growth expert who leads by example. She inspires her team to be as bold and exceptional as she is, all while offering support and encouragement throughout the journey."
  },
  {
    name: "Ijeoma Sonia Chiamaka",
    role: "Team Member",
    quote: "Victory is what you would get if warmth, dedication, attention to detail, passion, and patience were rolled into one. I have the pleasure of working with Victory on various projects as her team member. She not only helps me grow in Business Development but also supports my personal development. She is an amazing leader and is always willing to help whenever she is called upon. I wholeheartedly recommend Victory for any team, organization, or company; she would be a valuable asset to any team."
  },
  {
    name: "Yemisi Iyanda",
    role: "Business Development Professional",
    quote: "Working with Victory Mesona has significantly shaped my journey in Business Development. Before meeting her, I perceived business development as primarily focused on sales. However, she broadened my perspective, teaching me to recognize and pursue bigger opportunities. She has pushed me to be more thorough and detail-oriented, and it's evident in how much my email writing skills have improved. I'm excited to continue learning from her as we move forward."
  },
  {
    name: "Iweriebor Grant",
    role: "Professional",
    quote: "Victory has always been there, a constant support. Her dedication to building others up is unparalleled-she truly takes it to another level. Whether through her words of encouragement, her unwavering belief in those around her, or her willingness to go the extra mile to help others succeed, Victory embodies the essence of mentorship and selflessness. She's one of the people to whom I owe my success, and her impact extends far beyond just me, touching the lives of others who have been inspired by her."
  },
  {
    name: "Anonymous",
    role: "CEO, Regional Enterprise",
    quote: "Victory's strategic vision and hands-on leadership took our business from local presence to regional powerhouse. Her growth frameworks and partnerships made all the difference."
  },
  {
    name: "Anonymous",
    role: "Business Leader",
    quote: "Victory's business acumen and strategic foresight allowed us to unlock new markets and exceed our growth targets. Her ability to cultivate partnerships is unparalleled."
  },
  {
    name: "Anonymous",
    role: "Founder, Tech Startup",
    quote: "Victory's mentorship goes beyond just advice—she inspires real transformation in the lives of those she guides."
  },
  {
    name: "Anonymous",
    role: "Entrepreneur",
    quote: "Victory's words ignite action. She has the rare ability to communicate complex concepts in a way that resonates with everyone."
  }
];

const groupTestimonials = (list: Testimonial[], size: number) => {
  const grouped = [];
  for (let i = 0; i < list.length; i += size) {
    grouped.push(list.slice(i, i + size));
  }
  return grouped;
};

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({
  testimonial,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const characterLimit = 150;
  const isLongText = testimonial.quote.length > characterLimit;

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const displayedQuote =
    isLongText && !isExpanded
      ? `${testimonial.quote.substring(0, characterLimit)}...`
      : testimonial.quote;

  return (
    <motion.div
      layout
      transition={{ layout: { duration: 0.3, ease: "easeOut" } }}
      className="w-full md:w-1/3 bg-white shadow-lg rounded-lg p-6 flex flex-col min-h-[320px]"
    >
      <p className="text-sm font-semibold text-gray-500 text-center">
        <span className="text-[#FBB516]">{testimonial.name}</span>
      </p>
      <motion.div layout="position" className="mt-4 text-[#2B2A6B] text-center italic flex-grow">
        <p className="max-w-xs mx-auto">{displayedQuote}</p>
        {isLongText && (
        <button
          onClick={toggleExpand}
          className="mt-4 text-sm text-[#FBB516] hover:underline self-center font-semibold"
        >
          {isExpanded ? "Read less" : "Read more"}
        </button>
      )}
      </motion.div>
      
    </motion.div>
  );
};

const TestimonialSlider: React.FC = () => {
  const [current, setCurrent] = useState<number>(0);
  const [groupedTestimonials, setGroupedTestimonials] = useState<Testimonial[][]>([]);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768; // Tailwind's `md` breakpoint
      const groupSize = isMobile ? 1 : 3;
      setGroupedTestimonials(groupTestimonials(testimonials, groupSize));
      setCurrent(0); // Reset slider to the beginning on resize
    };

    handleResize(); // Set the initial grouping
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    if (groupedTestimonials.length === 0) return;
    setCurrent((prev) => (prev + 1) % groupedTestimonials.length);
  };

  const prevSlide = () => {
    if (groupedTestimonials.length === 0) return;
    setCurrent((prev) =>
      prev === 0 ? groupedTestimonials.length - 1 : prev - 1
    );
  };

  return (
    <>
      <h2 className="mt-20 md:mt-10 font-bold md:text-3xl text-xl flex align-center mx-auto text-[#FBB516] justify-center">
        Testimonials
      </h2>
      <p className="text-center mx-auto text-xs md:text-lg text-gray-500">
        What Businesses and Career Executives are saying about TVM
      </p>

      <div className="mt-10 relative w-full max-w-6xl mx-auto py-12 px-6 rounded-lg shadow-lg bg-gray-200">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {groupedTestimonials.map((group, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-full flex flex-col md:flex-row justify-center items-start gap-6"
              >
                {group.map((testimonial, index) => (
                  <TestimonialCard key={index} testimonial={testimonial} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center space-x-2 mt-6">
          {groupedTestimonials.map((_, index) => (
            <button
              key={index}
              className={`h-2 w-2 rounded-full ${
                current === index ? "bg-[#FBB516]" : "bg-gray-400"
              } transition-all duration-300`}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>

        {/* Prev Button */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2">
          <button
            className="p-2 bg-[#FBB516] hover:bg-[#2B2A6B] text-white rounded-full transition-colors duration-300"
            onClick={prevSlide}
            aria-label="Previous testimonials"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>

        {/* Next Button */}
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2">
          <button
            className="p-2 bg-[#FBB516] hover:bg-[#2B2A6B] text-white rounded-full transition-colors duration-300"
            onClick={nextSlide}
            aria-label="Next testimonials"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

export default TestimonialSlider;
