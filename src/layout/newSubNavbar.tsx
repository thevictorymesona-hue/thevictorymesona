import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";

// Types
type DropdownItem = {
  name: string;
  href: string;
};

type NavigationItem = {
  name: string;
  href: string;
  active: boolean;
  hasDropdown?: boolean;
  dropdownItems?: DropdownItem[];
};

type SubNavbarProps = {
  backgroundClass?: string;
}

const MotionLink = motion(Link);

const SubNavbar: React.FC<SubNavbarProps> = ({ backgroundClass = "bg-none" }) => {  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (index: number) => {
    setActiveDropdown(index);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const navigationItems: NavigationItem[] = [
    { name: "HOME", href: "/", active: false },
    { name: "ABOUT", href: "aboutTVM", active: false },
    {
      name: "STRATEGIST",
      href: "/strategist",
      active: false,
      // hasDropdown: true,
      // dropdownItems: [
      //   { name: "Growth Strategy", href: "/strategist" },
      //   { name: "Partnerships", href: "/partnerships" },
      // ],
    },
    {
      name: "FOUNDER",
      href: "/founder",
      active: false,
    },
    {
      name: "PROJECT ARCHITECT",
      href: "/executioneer",
      active: false,
    },
    { name: "TESTIMONIALS", href: "/testimonials", active: false },
    { name: "AWARDS", href: "/awards", active: false },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`
         fixed md:top-8 top-6 left-0 right-0 z-50 transition-all duration-300 ease-in-out
        ${isScrolled ? "bg-black/95 backdrop-blur-lg md:shadow-2xl" : "bg-black"}
      `}
    >
     <nav className={`relative ${backgroundClass}`}>
        <div className="max-w-7xl md:mx-auto px-0 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between md:h-20 h-12">
            {/* Logo */}
            <motion.div
              className="flex-shrink-0 flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link to="/">
                <img
                  src="/logos/TVM LOGOO-02.png"
                  alt="tvm logo"
                  className="md:w-30 w-30 md:h-12 h-10"
                />
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <div
                  key={index}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  <MotionLink
                    to={item.href}
                    className={`
                      relative px-3 py-2 text-xs font-medium tracking-wider transition-all duration-300 flex items-center gap-1
                      ${
                        item.active
                          ? "text-orange-400"
                          : "text-white hover:text-orange-400"
                      }
                    `}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <motion.div
                        animate={{ rotate: activeDropdown === index ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-3 h-3 ml-1" />
                      </motion.div>
                    )}
                    {item.active && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-400 to-purple-500"
                        layoutId="activeIndicator"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      />
                    )}
                  </MotionLink>

                  <AnimatePresence>
                    {item.hasDropdown &&
                      activeDropdown === index &&
                      item.dropdownItems && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-0 mt-2 w-56 bg-black/95 backdrop-blur-lg rounded-lg shadow-2xl border border-white/10 overflow-hidden"
                        >
                          {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                            <MotionLink
                              key={dropdownIndex}
                              to={dropdownItem.href}
                              className="block px-4 py-3 text-sm text-white hover:text-orange-400 hover:bg-white/5 transition-colors duration-200"
                              whileHover={{ x: 5 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              {dropdownItem.name}
                            </MotionLink>
                          ))}
                        </motion.div>
                      )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link to="/contact">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(249, 115, 22, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-[#FBB516] text-white text-sm font-medium rounded-lg flex items-center gap-2 "
                >
                  <Calendar className="w-4 h-4" />
                  BOOK VICTORY
                </motion.button>
              </Link>
              <Link to="https://bit.ly/ChatWithTVM">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(147, 51, 234, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="border border-white px-6 py-2 bg-[#2B2A6B] text-white text-sm font-medium rounded-lg flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  ONE-ON-ONE
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="xl:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white mr-2 hover:text-orange-400 transition-colors duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="xl:hidden bg-black/95 backdrop-blur-lg border-t border-white/10"
            >
              <div className="px-4 pb-4 space-y-0">
                {navigationItems.map((item, index) => (
                  <div key={index}>
                    <MotionLink
                      to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)} 
                      className={`
                        block py-2 text-sm font-medium tracking-wider transition-colors duration-200
                        ${
                          item.active
                            ? "text-orange-400"
                            : "text-white hover:text-orange-400"
                        }
                      `}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {item.name}
                    </MotionLink>
                    {item.hasDropdown &&
                      item.dropdownItems?.map((dropdownItem, dropdownIndex) => (
                        <MotionLink
                          key={dropdownIndex}
                          to={dropdownItem.href}
                          onClick={() => setIsMobileMenuOpen(false)} 
                          className="block ml-4 py-1 text-xs text-white hover:text-orange-400 transition-colors duration-200"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {dropdownItem.name}
                        </MotionLink>
                      ))}
                  </div>
                ))}

                {/* Mobile CTA Buttons */}
                <div className="pt-4 space-y-3 ">
                  <Link to="/contact">
                    <motion.button
                       onClick={() => setIsMobileMenuOpen(false)} 
                      whileTap={{ scale: 0.95 }}
                      className="w-full px-6 py-3 my-2 bg-[#FBB516] text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      BOOK VICTORY
                    </motion.button>
                  </Link>
                  <Link to="https://bit.ly/ChatWithTVM">
                    <motion.button
                       onClick={() => setIsMobileMenuOpen(false)} 
                      whileTap={{ scale: 0.95 }}
                      className="border border-white w-full px-6 py-3 bg-[#2B2A6B] text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2"
                    >
                      <User className="w-4 h-4" />
                      ONE-ON-ONE
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="absolute inset-0 pointer-events-none" />
    </motion.header>
  );
};

export default SubNavbar;
