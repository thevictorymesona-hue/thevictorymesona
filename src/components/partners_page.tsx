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

export default function PartnersPage() {
  return (
    <section className="w-full py-12 bg-white">
      <div className="container mx-auto px-4 py-6">
        {/* Heading & Description */}
        <div className="mb-10 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2B2A6B] mb-4">
            Partnership Development, Revenue Growth and Impact
          </h2>
          <p className="text-black text-base md:text-lg leading-relaxed text-left md:text-center text-wrap">
            Victory is cultivating a robust network of partners and stakeholders across public and private sectors,
            collaborating with prestigious organizations to expertly amplify brand visibility and reputation through
            strategic partnerships and innovative growth campaigns, while using data-driven strategies to transform
            business operations.
          </p>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-center">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              className="flex items-center justify-center hover:grayscale transition duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <img
                src={logo.image}
                alt={logo.name}
                className="h-8 md:h-12 object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
