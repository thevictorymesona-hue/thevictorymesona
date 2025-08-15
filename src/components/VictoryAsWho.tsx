import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const roles = [
  {
    id: "strategist",
    title: "Strategist",
    text: "Victory Mesona is a results-driven growth strategist...",
    image: "/IMG_3677.webp",
  },
  {
    id: "founder",
    title: "Founder/CEO",
    text: "Victory Mesona is the visionary Founder and CEO of Growth Padi...",
    image: "/VIC-15-crtd.webp",
  },
  {
    id: "executioneer",
    title: "Project Architect",
    text: "View Past Projects",
    image: "/IMG-20240710-WA0014.webp",
  },
  {
    id: "catalyst",
    title: "TVM Catalyst",
    text: "Victory's passion for growth is evident in her ability to mentor...",
    image: "/tvm_1.webp",
  },
];

const VictoryAs = () => {
  return (
    <section className="bg-[#2B2A6B] py-14 text-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-4">
        {roles.map((role) => (
          <motion.div
            key={role.id}
            whileHover={{ scale: 1.03 }}
            className="relative group rounded-2xl overflow-hidden shadow-lg bg-[#2B2A6B]"
          >
            <div className="py-2 text-center font-bold bg-black">{role.title}</div>
            <Link to={`/${role.id}`} className="block h-full">
              <img
                src={role.image}
                alt={role.title}
                className="w-full h-full object-cover"
                style={{
                  filter:
                    "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
                }}
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-center px-4">
                <p className="text-sm md:text-base font-semibold text-white">{role.text}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default VictoryAs;
