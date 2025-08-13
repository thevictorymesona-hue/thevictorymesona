import React from "react";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
//import { cn } from "@/lib/utils"; // shadcn utility
import { Card, CardContent } from "@/components/ui/card";

const marqueeText = "Growth isn’t just about numbers; it’s about people, purpose, and creating value that lasts. – Victory Mesona";

export const MarqueeBanner: React.FC = () => {
  return (
    <Card className="overflow-hidden bg-[#2B2A6B]  text-gray-200 border-none shadow-none  w-full">
      <CardContent className="py-4 px-2 md:px-6 flex items-center relative">
        <Megaphone className="w-6 h-6 mr-3 animate-pulse shrink-0" />
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="whitespace-nowrap flex gap-10"
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{
              repeat: Infinity,
              duration: 12,
              ease: "linear",
            }}
          >
            {Array(2)
              .fill(marqueeText)
              .map((text, idx) => (
                <span key={idx} className="text-base md:text-3xl font-semibold">
                  {text}
                </span>
              ))}
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarqueeBanner;
