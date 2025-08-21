"use client";
import { useState, useEffect } from "react";
import React from "react";
import { motion } from "framer-motion";

const logos = [
  { name: "Microsoft", image: "/logos/microsoft_logo.png" },
  { name: "Google", image: "/logos/google_logo.png" },
  { name: "WEF", image: "/logos/wef.png" },
  { name: "ILO", image: "/logos/ilo.png" },
  { name: "AWS", image: "/logos/aws.png" },
  { name: "UBS", image: "/logos/ubs.png" },
  { name: "Nexford University", image: "/logos/nexford.svg" },
  { name: "ACCA", image: "/logos/acca.png" },
  { name: "Cowrywise", image: "/logos/cowrywise.svg" },
  { name: "Risevest", image: "/logos/risevest.svg" },
  { name: "Ethopian Airlines", image: "/logos/ethiopian-airlines.png" },
  { name: "Guiness", image: "/logos/guinness.png" },
  // { name: "JOOPSA", image: "/logos/joopsa.png" },
  { name: "Wema Bank", image: "/logos/wema-bank.svg" },
  { name: "Jumia", image: "/logos/Jumia.png" },
  { name: "Glovo", image: "/logos/Glovo.svg" },
  { name: "NNPC", image: "/logos/NNPC.png" },
];

const TypingText: React.FC = () => {
  const text = "Building Africa's Largest Growth Engine";
  const [displayedText, setDisplayedText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    switch (phase) {
      case "typing":
        if (displayedText.length < text.length) {
          timeoutId = setTimeout(() => {
            setDisplayedText(text.slice(0, displayedText.length + 1));
          }, 80);
        } else {
          // Move to pause phase after typing completes
          timeoutId = setTimeout(() => setPhase("pausing"), 2000);
        }
        break;
      
      case "pausing":
        // After pause, start deleting
        timeoutId = setTimeout(() => setPhase("deleting"), 2000);
        break;
      
      case "deleting":
        if (displayedText.length > 0) {
          timeoutId = setTimeout(() => {
            setDisplayedText(displayedText.slice(0, -1));
          }, 50);
        } else {
          // Restart typing after deletion completes
          timeoutId = setTimeout(() => setPhase("typing"), 400);
        }
        break;
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, phase, text]);

  return (
    // This container centers the h1, which is now an inline-block.
    // This ensures the text and cursor are centered together as a single unit.
    <div className="flex justify-center items-center mb-4 min-h-[4.5rem] md:min-h-[3rem]">
      <h1 className="inline-block text-3xl md:text-5xl font-extrabold text-[#FBB516] z-10 text-center">
        {displayedText}
        {/* The cursor is now an inline-block span within the h1, so it flows with the text */}
        <span className="inline-block w-[3px] h-8 md:h-12 bg-[#FBB516] ml-2 animate-pulse align-bottom"></span>
      </h1>
    </div>
  );
};

const SubNavbar = () => {
  return (
    <>
    </>
    // <div className="absolute top-0 left-0 right-0 z-20 p-4">
    //   <div className="text-white text-sm opacity-70">Navigation placeholder</div>
    // </div>
  );
};

export const NewHeroPage = () => {
  return (
    <div>
      <section
        className="md:top-28 relative md:h-screen bg-[#2B2A6B] text-white"
        style={{ minHeight: "60vh" }}
      >
        <SubNavbar />
        {/* Background */}
        <div className="absolute inset-0">
           {/* <img
            src="/logos/TVM_logo_navbar.png"
            alt="Victory Mesona Logo"
            className="md:h-12 h-8 w-auto"
          /> */}
          <img
            src="/9T2A1657.webp"
            alt="Victory Mesona"
            className=" w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-[#2B2A6B] opacity-60"></div>
        </div>
        {/* Foreground Content */}
        <div className="relative container mx-auto px-4 md:mt-0 mt-16 text-center flex flex-col items-center justify-center h-full min-h-[60vh]">
          <TypingText />
          <div className="max-w-4xl text-base md:text-lg z-10 text-gray-200 mt-8">
            <p className="text-sm my-2">
              <strong className="text-white text-sm">
                Top African Growth Engineer:
              </strong>{" "}
              Partner with Victory to unlock your organization's growth
              potential.
            </p>
            <p className="text-sm">
              <strong className="text-white">The Catalyst:</strong> In need of a
              mentor or speaker to give your audience a transformational
              experience? Connect with Victory.
            </p>
            <p className="mt-6">
              <a
                href="https://bit.ly/ChatWithTVM"
                className="inline-block bg-[#FBB516] hover:bg-yellow-500 text-[#2B2A6B] md:text-lg text-xs font-semibold md:px-6 px-4 py-3 rounded-full transition duration-300"
              >
                Schedule a free clarity call with TVM
              </a>
            </p>
          </div>

          <section className="w-full absolute -bottom-2 left-0 right-0 z-10 overflow-hidden py-6">
            <motion.div
              className="flex"
              animate={{
                x: ["0%", "-100%"],
              }}
              transition={{
                ease: "linear",
                duration: 40,
                repeat: Infinity,
              }}
            >
              {[...logos, ...logos].map((logo, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-2 md:mx-8 flex items-center justify-center min-w-[60px] md:min-w-[120px]"
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="h-6 md:h-8 object-contain bg-white"
                  />
                </div>
              ))}
            </motion.div>
          </section>
        </div>
        
      </section>
      
    </div>
  );
};

export default NewHeroPage;