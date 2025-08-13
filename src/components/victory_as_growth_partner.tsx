import { motion } from 'framer-motion';
import { 
  Award, 
  Globe, 
  TrendingUp, 
  Users, 
  Target, 
  Briefcase, 
  GraduationCap,
  Heart,
  Rocket,
  Star,
  MapPin,
  DollarSign
} from 'lucide-react';

const GrowthAndPartnerShip = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const stats = [
    { icon: DollarSign, value: "$1M+", label: "Sales Revenue Raised" },
    { icon: Users, value: "20+", label: "Business Developers Trained" },
    { icon: Briefcase, value: "50+", label: "Businesses Supported" },
    { icon: Globe, value: "22", label: "Countries Reached" }
  ];

  const achievements = [
    { 
      title: "Founder of the Year", 
      organization: "She Awards", 
      icon: Award,
      color: "#FBB516" 
    },
    { 
      title: "Recognition", 
      organization: "Hult Prize", 
      icon: Star,
      color: "#F26B6B" 
    },
    { 
      title: "Top Graduate", 
      organization: "Fate Foundation Next Economy Program 2023", 
      icon: GraduationCap,
      color: "#683795" 
    }
  ];

  const partnerships = [
    "International Labour Organization",
    "World Economic Forum", 
    "AWS", 
    "Google", 
    "Salesforce",
    "McKinsey",
    "LinkedIn"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2B2A6B] via-[#683795] to-[#2B2A6B] py-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute top-10 right-20 w-40 h-40 bg-[#FBB516] rounded-full opacity-20 blur-2xl"
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div 
            className="absolute bottom-20 left-16 w-32 h-32 bg-[#F26B6B] rounded-full opacity-30 blur-xl"
            animate={{ 
              y: [-20, 20, -20],
              x: [-10, 10, -10]
            }}
            transition={{ 
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.h1 
              variants={itemVariants}
              className="text-5xl lg:text-7xl font-bold text-white mb-6"
            >
              Meet The 
              <motion.span 
                className="block bg-gradient-to-r from-[#FBB516] to-[#F26B6B] bg-clip-text text-transparent"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ backgroundSize: "200% 200%" }}
              >
                Victory Mesona
              </motion.span>
            </motion.h1>
            
            <motion.div 
              variants={itemVariants}
              className="space-y-4"
            >
              <div className="inline-block bg-[#FBB516] text-[#2B2A6B] px-6 py-2 rounded-full font-semibold text-sm">
                TVM - Top African Growth Engineer
              </div>
              <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
                Victory Mesona is a results-driven growth strategist with a remarkable ability to drive exponential business growth, forge strategic partnerships, and streamline operations. With a focus on sustainable solutions, she leverages her expertise to empower organizations to thrive in competitive markets.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Revenue Statement */}
        <motion.div
          className="absolute top-8 left-8 hidden lg:block"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.div 
            className="bg-[#FBB516] text-[#2B2A6B] rounded-2xl p-6 max-w-xs shadow-2xl"
            animate={{ 
              y: [-8, 8, -8]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-[#2B2A6B]" />
              <div>
                <div className="text-2xl font-bold">$500K+</div>
                <div className="text-sm font-medium">Revenue Generated</div>
              </div>
            </div>
            <p className="text-xs mt-2 opacity-90">
              Through strategic partnerships & B2B expansion across West Africa
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <motion.div 
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -10 }}
                >
                  <stat.icon className="w-12 h-12 text-[#2B2A6B] mx-auto mb-4" />
                  <motion.div 
                    className="text-3xl font-bold text-[#2B2A6B] mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  >
                    {stat.value}
                  </motion.div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Key Expertise Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#2B2A6B] mb-4">Key Expertise</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Driving transformative business growth through strategic initiatives and data-driven solutions
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-[#2B2A6B]"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <TrendingUp className="w-12 h-12 text-[#2B2A6B] mb-6" />
              <h3 className="text-xl font-bold text-[#2B2A6B] mb-4">Transformative Growth Initiatives</h3>
              <p className="text-gray-700 leading-relaxed">
                Spearheads transformative business growth initiatives across product development, customer acquisition, and regional expansion, achieving measurable outcomes.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-[#FBB516]"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Target className="w-12 h-12 text-[#FBB516] mb-6" />
              <h3 className="text-xl font-bold text-[#2B2A6B] mb-4">Strategic Growth Design</h3>
              <p className="text-gray-700 leading-relaxed">
                Designs and implements growth strategies that align customer success campaigns with operational goals, increasing brand presence and engagement.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-[#F26B6B]"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <Briefcase className="w-12 h-12 text-[#F26B6B] mb-6" />
              <h3 className="text-xl font-bold text-[#2B2A6B] mb-4">Performance Optimization</h3>
              <p className="text-gray-700 leading-relaxed">
                Optimizes organizational performance by leading process improvements and developing data-informed strategies through multivariate A/B testing.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-96 bg-gradient-to-br from-[#2B2A6B] to-[#683795] rounded-3xl p-1">
                  <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-[#FBB516] rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Users className="w-12 h-12 text-[#2B2A6B]" />
                      </div>
                      <p className="text-gray-600">Victory Mesona</p>
                      <p className="text-sm text-gray-400">Professional Photo</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 bg-[#FBB516] rounded-xl p-3"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <Rocket className="w-6 h-6 text-[#2B2A6B]" />
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-[#F26B6B] rounded-xl p-3"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Heart className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Column - Story */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <motion.div variants={itemVariants}>
                <h2 className="text-4xl font-bold text-[#2B2A6B] mb-6">The Journey Begins</h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Victory Mesona has worn many hats throughout her career, evolving from a lawyer to one of Africa's top growth engineers. Her journey into business development began unexpectedly during her law studies, where she discovered her passion through volunteering.
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Her impact was immediate and profound, setting the foundation for a career defined by growth and transformation. Currently she holds a Masters in Entrepreneurship as well as multiple certifications from McKinsey, Google, LinkedIn and more.
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="bg-gradient-to-r from-[#FBB516]/10 to-[#F26B6B]/10 rounded-2xl p-6 border-l-4 border-[#FBB516]">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    With over 6 years experience, Victory has fast become a dynamic business growth engineer, scaling startups, empowering SMEs, and delivering high-ticket projects for global organizations and Fortune 500 companies.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Partnerships Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[#2B2A6B] mb-4">Trusted by Global Leaders</h2>
            <p className="text-gray-600 text-lg">Successful collaborations with high-value partners</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {partnerships.map((partner, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <p className="text-[#2B2A6B] font-semibold text-sm text-center">{partner}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#2B2A6B] mb-4">Recognition & Awards</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Victory's exceptional efforts have earned her multiple accolades, reinforcing her as an inspiration for young Nigerian women striving for excellence.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="text-center">
                  <motion.div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ backgroundColor: achievement.color }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <achievement.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-[#2B2A6B] mb-2">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.organization}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Growth Padi Section */}
      <section className="py-20 bg-gradient-to-r from-[#2B2A6B] to-[#683795]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl font-bold mb-6"
            >
              Growth Padi
            </motion.h2>
            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed mb-8"
            >
              Currently, Victory is the driving force behind <span className="text-[#FBB516] font-semibold">Growth Padi</span>, a business growth hub empowering African businesses to scale sustainably. Under her leadership, Growth Padi has supported over 50+ businesses and trained 10+ growth experts in launching or expanding operations, creating lasting value across industries.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-2xl mx-auto border border-white/20"
            >
              <Target className="w-12 h-12 text-[#FBB516] mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Her Mission</h3>
              <p className="text-lg leading-relaxed">
                Building Africa's Finest and Largest Business Growth Engine while empowering African youths to kickstart a career in Growth.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Global Impact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#2B2A6B] mb-4">Global Impact</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              As a global citizen and passionate advocate for the UN Sustainable Development Goals (SDGs), youth leadership, and community development, Victory leverages her expertise as a certified project manager to create meaningful impact across the globe.
            </p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-[#FBB516]/10 to-[#F26B6B]/10 rounded-3xl p-12"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <MapPin className="w-12 h-12 text-[#2B2A6B] mb-4" />
                <h3 className="text-2xl font-bold text-[#2B2A6B] mb-4">Three Continents, Endless Impact</h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  She has led diverse teams on transformative projects spanning three continents and 22 countries, gaining invaluable insights across industries and markets. Victory's commitment to lifelong learning and her "striving for excellence" ethos make her a sought-after leader in the business growth space.
                </p>
              </div>
              <div className="text-center">
                <motion.div 
                  className="w-48 h-48 bg-gradient-to-br from-[#2B2A6B] to-[#683795] rounded-full flex items-center justify-center mx-auto"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                  <Globe className="w-24 h-24 text-white" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Floating Quote at Bottom */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-gradient-to-r from-[#2B2A6B] to-[#683795] rounded-3xl p-8 max-w-2xl mx-auto text-white"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-2xl font-light italic leading-relaxed mb-4">
                "Growth isn't just about numbers; it's about people, purpose, and creating value that lasts."
              </p>
              <p className="text-[#FBB516] font-semibold">– Victory Mesona</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default GrowthAndPartnerShip;