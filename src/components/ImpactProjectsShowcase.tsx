import { motion, useScroll, useTransform } from "framer-motion";
import {
  Users,
  Globe,
  TrendingUp,
  Award,
  MapPin,
  Calendar,
  //ExternalLink,
  ChevronRight,
  Heart,
  Briefcase,
  GraduationCap,
  Building2,
  Film,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

const ImpactProjectsShowcase = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  //const [activeProject, setActiveProject] = useState(null);
  const currentYear = new Date().getFullYear();

  const projects = [
    {
      id: 1,
      link: "https://www.youtube.com/watch?v=u5WIPc2n5V4",
      title: "World's Largest Lesson Cambodia",
      year: 2022,
      description:
        "Collaborated with AWS to deliver a learning experience for 1,000+ Cambodian children, fostering education and awareness.",
      impact: "1,000+",
      impactLabel: "Children Reached",
      partner: "AWS",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      category: "Education",
    },
    {
      id: 2,
      // link: "https://learninghub.ilo.org/updates/Equipping-Asia-Pacifics-youth-with-entrepreneurial-skills-for-sustainable-growth",
      title: "Equipping Asia Pacific Youth with Entrepreneurial Skills",
      year: 2023,
      description:
        "Led the International Labour Organization (ILO) funded project to deliver custom training across 9 countries in Asia empowering 20,000+ young people.",
      impact: "20,000+",
      impactLabel: "Youth Empowered",
      partner: "ILO",
      countries: 9,
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      category: "Entrepreneurship",
    },
    {
      id: 3,
      title: "Jobs4Youth MEA Regional Youth Speak Forum",
      year: 2019,
      description:
        "As conference Manager, collaborated with key stakeholders to equip 400+ youths with critical skills to tackle unemployment.",
      impact: "400+",
      impactLabel: "Youth Equipped",
      partner: "Microsoft",
      supporters: ["OSSAP SDGs Nigeria", "Cowrywise", "Civic Lab"],
      icon: <Users className="w-6 h-6" />,
      color: "from-purple-500 to-violet-500",
      category: "Employment",
    },
    {
      id: 4,
      title: "Healthcare Expansion Across Nigeria",
      year: 2024,
      description:
        "Spearheaded growth initiatives from 1 to 36 states in 11 months, onboarding 1,000+ partners, including pharmacies, hospitals, and labs.",
      impact: "1,000+",
      impactLabel: "Healthcare Partners",
      states: 36,
      growth: "40%",
      icon: <Building2 className="w-6 h-6" />,
      color: "from-red-500 to-pink-500",
      category: "Healthcare",
    },
    {
      id: 5,
      title: "The Filmakademie German-Nigerian Workshop",
      year: 2022,
      description:
        "Program Manager in collaboration with Afrinolly. Oversaw program delivery and managed participants from 5+ countries for the short film 'World Cup Ride'.",
      impact: "5+",
      impactLabel: "Countries Involved",
      partner: "Afrinolly",
      icon: <Film className="w-6 h-6" />,
      color: "from-orange-500 to-amber-500",
      category: "Media & Arts",
    },
    {
      id: 6,
      link: "https://guardian.ng/technology/facebook-afrinolly-partner-to-empower-creators-with-digital-skills/",
      title: "Facebook for Creators Project",
      year: 2018,
      description:
        "Led implementation as technical partner for Afrinolly, training 3,000+ young people in digital tools for economic empowerment.",
      impact: "3,000+",
      impactLabel: "Creators Trained",
      partner: "Facebook & Afrinolly",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-blue-600 to-indigo-600",
      category: "Digital Skills",
    },
    {
      id: 7,
      title: "Light and Skills Initiative",
      year: 2025,
      description:
        "A faith-based program empowering youth through on-demand skill acquisition and personal development.",
      impact: "Active",
      impactLabel: "Current Program",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "from-yellow-500 to-orange-500",
      category: "Skills Development",
    },
    {
      id: 8,
      title: "Happy Child Project",
      year: 2017,
      description:
        "Community development project supported over 50+ children in orphanages with educational materials and skill-building resources.",
      impact: "50+",
      impactLabel: "Children Supported",
      icon: <Heart className="w-6 h-6" />,
      color: "from-pink-500 to-rose-500",
      category: "Community",
    },
    {
      id: 9,
      title: "Bold Money Women",
      year: 2025,
      description:
        "An intimate gathering of 60+ young women to share about business, life, career and money. Community, peer learning, networking and empowering women that lead generations.",
      impact: "60+",
      impactLabel: "Women Empowered",
      icon: <Award className="w-6 h-6" />,
      color: "from-purple-600 to-pink-600",
      category: "Women Empowerment",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const totalImpact = projects.reduce((acc, project) => {
    const impact = parseInt(project.impact.replace(/[^0-9]/g, "")) || 0;
    return acc + impact;
  }, 0);

  return (
    <div className="mt-16 relative min-h-screen bg-[#1a1941] p-4 md:p-8 overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          y: backgroundY,
        }}
      />
      <div className="absolute inset-0 z-0 bg-[#2B2A6B]/95 backdrop-blur-sm" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
        >
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <Globe className="w-5 h-5 text-[#FBB516]" />
              <span className="text-[#FBB516] font-medium">
                TVM Global Impact Portfolio
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold bg-[#FBB516] to-pink-400 bg-clip-text text-transparent mb-6">
              Impact Projects
            </h1>

            <p className="text-xl text-white mb-8 max-w-3xl mx-auto md:mx-0">
              Transforming communities across continents through innovative
              programs, strategic partnerships, and sustainable impact
              initiatives.
            </p>

            {/* Impact Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto md:mx-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-[#FBB516]">
                  {totalImpact.toLocaleString()}+
                </div>
                <div className="text-gray-300">Lives Impacted</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-purple-400">
                  {projects.length}+
                </div>
                <div className="text-gray-300 ">Major Projects</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-pink-400">
                  {currentYear - 2018}+
                </div>
                <div className="text-gray-300">Years of Impact</div>
              </motion.div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <img
              src="/IMG-20240710-WA0014.webp"
              alt="Impact Projects"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              style={{
                filter:
                  "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative"
            >
              <div className="bg-[#2B2A6B] backdrop-blur-sm rounded-3xl p-8 border border-gray-200 hover:border-white/40 transition-all duration-300 h-full">
                {/* Project Header */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`p-3 rounded-2xl text-white bg-[#FBB516] shadow-lg`}
                  >
                    {project.icon}
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-white text-sm">
                      <Calendar className="w-4 h-4" />
                      {project.year}
                    </div>
                    <div className="text-xs text-[#FBB516] mt-1">
                      {project.category}
                    </div>
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-[#FBB516] mb-0 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
 {/* Project Description */}
                <p className="text-white text-sm leading-relaxed mb-2">
                  <span className="inline">{project.description}</span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#FBB516] hover:underline ml-1"
                    ><span>Learn More</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  )}
                </p>
                {/* Project Description */}
                {/* <p className="text-white text-sm leading-relaxed mb-6">
                  <span className="inline">{project.description}</span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#FBB516] hover:underline ml-1"
                    >
                     
                    </a>
                  )}
                </p> */}

                {/* Impact Metrics */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between bg-white/5 rounded-xl p-3">
                    <span className="text-[#FBB516] text-sm">
                      {project.impactLabel}
                    </span>
                    <span
                      className={`font-bold text-lg bg-white bg-clip-text text-transparent`}
                    >
                      {project.impact}
                    </span>
                  </div>

                  {project.countries && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-[#FBB516]" />
                      <span className="text-white">
                        {project.countries} Countries
                      </span>
                    </div>
                  )}

                  {project.states && (
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-[#FBB516]" />
                      <span className="text-white">
                        {project.states} States
                      </span>
                    </div>
                  )}

                  {project.growth && (
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="text-white">
                        {project.growth} Revenue Growth
                      </span>
                    </div>
                  )}
                </div>

                {/* Partners */}
                <div className="space-y-2">
                  {project.partner && (
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#FBB516] rounded-full"></div>
                      <span className="text-sm text-white">
                        Partner: {project.partner}
                      </span>
                    </div>
                  )}

                  {project.supporters && (
                    <div className="mt-2">
                      <div className="text-xs text-[#FBB516] mb-1">
                        Supported by:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {project.supporters.map((supporter, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-white/10 px-2 py-1 rounded-full text-white"
                          >
                            {supporter}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-[#2B2A6B] to-[#FBB516] hover:from-[#FBB516] hover:to-[#2B2A6B]  rounded-3xl p-12 border border-white/20">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Create Impact Together?
            </h2>
            <p className="text-white mb-8 max-w-2xl mx-auto">
              Join me in building sustainable solutions that transform
              communities and empower the next generation of changemakers.
            </p>
            <Link to="https://bit.ly/ChatWithTVM">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
              >
                Let's Collaborate <ChevronRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ImpactProjectsShowcase;
