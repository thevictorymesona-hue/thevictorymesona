import { motion } from "framer-motion";
import { Send, Phone, Mail, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    hover: {
      x: 5,
      color: "#f97316",
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const companyLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/aboutTVM" },
    { name: "Strategist", href: "/strategist" },
    { name: "Portfolio", href: "/core-competencies" },
  ];

  const socialLinks = [
    // { name: "Facebook", href: "https://facebook.com" },
    { name: "Instagram", href: "https://www.instagram.com/thevictorymesona?igsh=MjdoMm14cHU4Y3Y3" },
    { name: "TVM Circle", href: "https://tvmcircle.substack.com/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/vicky-m-businessgrowth/" },
    { name: "X", href: "https://x.com/vikitane?s=21" },
  ];

  return (
    <footer className="bg-[#2B2A6B] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("/grid_bg.jpg")`,
        }} />
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-12 gap-12 lg:gap-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            
            {/* Left Column - Main Content */}
            <div className="xl:col-span-5 space-y-8">
              <motion.div variants={itemVariants}>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Launch. Scale. Partner. Grow.{" "}
                  <span className="text-[#FBB516]">with Victory</span>.
                </h2>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-8"
                variants={containerVariants}
              >
                <motion.div variants={itemVariants} className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm font-medium text-gray-400 uppercase tracking-wider">
                    <Phone className="w-4 h-4" />
                    <span>Call Our Office</span>
                  </div>
                  <motion.a
                    href="tel:+2348100819573"
                    className="md:text-xl font-medium text-white hover:text-orange-400 transition-colors duration-300 block"
                    whileHover={{ scale: 1.02 }}
                  >
                    +234 810 910 9491
                  </motion.a>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm font-medium text-gray-400 uppercase tracking-wider">
                    <Mail className="w-4 h-4" />
                    <span>Send A Message</span>
                  </div>
                  <motion.a
                    href="mailto:info@domain.com"
                    className="md:text-xl font-medium text-white hover:text-orange-400 transition-colors duration-300 block"
                    whileHover={{ scale: 1.02 }}
                  >
                   thevictorymesona@gmail.com
                  </motion.a>
                </motion.div>
              </motion.div>
            </div>

            {/* Middle Column - Company Links */}
            <motion.div
              className="xl:col-span-3 space-y-6"
              variants={itemVariants}
            >
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                Company
              </h3>
              <nav className="space-y-4">
                {companyLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    variants={linkVariants}
                    whileHover="hover"
                    custom={index}
                  >
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-300 flex items-center group"
                    >
                      <span className="md:text-lg text-sm">{link.name}</span>
                      <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  </motion.div>
                ))}
              </nav>
            </motion.div>

            {/* Right Column - Social Links */}
            <motion.div
              className="xl:col-span-3 space-y-6"
              variants={itemVariants}
            >
              <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                Follow Us
              </h3>
              <nav className="space-y-4">
                {socialLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    variants={linkVariants}
                    whileHover="hover"
                    custom={index}
                  >
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300  hover:text-orange-400 transition-colors duration-300 flex items-center group"
                    >
                      <span className="md:text-lg text-sm">{link.name}</span>
                      <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  </motion.div>
                ))}
              </nav>
            </motion.div>

            {/* Logo Section */}
            <motion.div
              className="xl:col-span-1 flex justify-center xl:justify-end"
              variants={logoVariants}
              whileHover="hover"
            >
              <Link to="/contact" className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 text-2xl font-bold">
                <span className="text-[#FBB516]">Contact</span>
                <Send className="w-6 h-6 text-[#FBB516] transform rotate-45" />
              </div>
              </Link>
            </motion.div>
          </motion.div>

          {/* Bottom Section */}
          <motion.div
            className="md:mt-16 md:pt-8 pt-4 border-t border-gray-800"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
              
              {/* Legal Text */}
              <motion.div
                className="text-sm text-gray-400 max-w-2xl leading-relaxed"
                variants={itemVariants}
              >
                <p>
                 Let’s build something great together—whether it’s business advisory, growth strategy, career mentorship or just an event.
                 I'm looking forward to working with you!
                </p>
              </motion.div>

              {/* Copyright */}
              <motion.div
                className="flex flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 text-sm text-gray-400"
                variants={itemVariants}
              >
              <span>© {currentYear} Powered By</span>
                <motion.a
                  href="https://softzenith.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="md:px-0 px-1 text-[#FBB516] hover:text-orange-400 transition-colors duration-300 underline underline-offset-4"
                  whileHover={{ scale: 1.05 }}
                >
                 Softzenith
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Animation Elements */}
      <motion.div
        className="absolute top-20 right-20 w-2 h-2 bg-orange-400 rounded-full opacity-60"
        animate={{
          y: [-10, 10, -10],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-32 left-16 w-1 h-1 bg-green-400 rounded-full opacity-40"
        animate={{
          y: [5, -15, 5],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </footer>
  );
};

export default Footer;