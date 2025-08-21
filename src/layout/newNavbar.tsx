import { motion } from "framer-motion"
import { Phone, Mail } from "lucide-react"

export const NewNavbar = () => {
  return (
    <div>
        <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className=" fixed top-0 left-0 right-0 z-50 w-full md:py-2 py-1 px-4 md:px-8 bg-gradient-to-r from-[#F26B6B] via-[#C75B7C] to-[#683795] text-white text-xs md:text-base font-medium"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-start md:gap-x-4 gap-x-2  md:gap-y-2 gap-y-1 flex-wrap">
          <a href="tel:+2348109109491" className="flex items-center md:gap-2 gap-1 hover:underline">
            <Phone className="w-4 h-4" />
            <span>+234 810 910 9491</span>
          </a>
          <span className="text-white hidden md:inline">|</span>
          <a href="mailto:thevictorymesona@gmail.com" className="flex items-center md:gap-2 gap-1 hover:underline">
            <Mail className="w-4 h-4" />
            <span>thevictorymesona@gmail.com</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}
