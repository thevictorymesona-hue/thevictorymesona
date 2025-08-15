import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Target,
  TrendingUp,
  Users,
  //Settings,
  // Award,
  Crown,
  Briefcase,
  Star,
  HandHeart,
  Cog,
  GraduationCap,
  Trophy,
  DollarSign,
} from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

  //const currentYear = new Date().getFullYear();
  const experienceYears = 7;

  const coreCompetencies = [
    {
      id: 1,
      title: "Project Management",
      description:
        "Planning, executing, and delivering complex projects within scope and on time.",
      icon: <Target className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Strategic Planning",
        "Risk Management",
        "Resource Allocation",
        "Timeline Optimization",
      ],
      experience: "7+ Years",
    },
    {
      id: 2,
      title: "Growth & Market Expansion Strategy",
      description:
        "Identifying market opportunities and formulating strategies for long-term expansion.",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Market Analysis",
        "Competitive Intelligence",
        "Growth Hacking",
        "Strategic Planning",
      ],
      experience: "7+ Years",
    },
    {
      id: 3,
      title: "Business Development",
      description:
        "Building strategic partnerships and collaborations, optimizing key client relationships, and driving revenue growth.",
      icon: <Briefcase className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Partnership Building",
        "Revenue Optimization",
        "Client Relations",
        "Deal Structuring",
      ],
      experience: "7+ Years",
    },
    {
      id: 4,
      title: "Stakeholder Management",
      description:
        "Collaborating effectively with internal teams, clients, and external stakeholders, advancing shared business outcomes.",
      icon: <HandHeart className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Communication",
        "Negotiation",
        "Relationship Building",
        "Conflict Resolution",
      ],
      experience: "7+ Years",
    },
    {
      id: 5,
      title: "Operational Excellence",
      description:
        "Building systems, SOPs and frameworks guaranteed to streamline operations, increase and automate value delivery.",
      icon: <Cog className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Process Automation",
        "System Design",
        "SOP Development",
        "Quality Assurance",
      ],
      experience: "7+ Years",
    },
    {
      id: 6,
      title: "Team Leadership",
      description:
        "Mentoring and managing teams to enhance productivity and achieve collective goals.",
      icon: <Users className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Team Building",
        "Performance Management",
        "Mentoring",
        "Strategic Leadership",
      ],
      experience: "7+ Years",
    },
    {
      id: 7,
      title: "Business Training & Coaching",
      description:
        "Training and coaching founders to launch, scale and expand million dollar initiatives.",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "from-[#FBB516] to-yellow-400",
      skills: [
        "Executive Coaching",
        "Curriculum Development",
        "Scaling Strategies",
        "Founder Mentorship",
      ],
      experience: "7+ Years",
    },
  ];

  const awards = [
    {
      id: 1,
      title: "Founder of the Year Awards (FOYA)",
      organization: "SHE Awards",
      achievement: "2nd Runner-Up",
      year: 2023,
      icon: <Crown className="w-6 h-6" />,
      color: "from-yellow-400 to-orange-500",
      description:
        "Recognized for outstanding entrepreneurial leadership and innovation",
    },
    {
      id: 2,
      title: "Tony Elumelu Foundation Awardee",
      organization: "Tony Elumelu Foundation",
      achievement: "$5,000 Seed Funding",
      year: 2023,
      icon: <DollarSign className="w-6 h-6" />,
      color: "from-[#F26B6B] to-[#F26B6B]",
      description:
        "Selected for prestigious entrepreneurship program and funding",
    },
    {
      id: 3,
      title: "The Next Economy Program (TNE)",
      organization: "FATE Foundation",
      achievement: "2nd Runner-Up",
      year: 2023,
      icon: <Trophy className="w-6 h-6" />,
      color: "from-purple-400 to-violet-500",
      description:
        "Recognized for innovative business solutions and market impact",
    },
  ];

export const CoreCompetencies = () => {
  const [currentAwardIndex, setCurrentAwardIndex] = useState(0);
  
  // Auto-rotate awards
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAwardIndex((prev) => (prev + 1) % awards.length);
      console.log("Current Award Index:", currentAwardIndex);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 bg-[#2B2A6B]">
      <div className="max-w-7xl mx-auto">
      
      <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
        >
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 md:mt-16 py-2 mb-6">
              <Star className="w-5 h-5 text-[#FBB516]" />
              <span className="text-[#FBB516] font-medium">
                Professional Excellence
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-[#FBB516] bg-clip-text text-transparent mb-6">
              Expertise & Recognition
            </h1>

            <p className="md:text-xl text-white mb-8 max-w-4xl mx-auto md:mx-0 leading-relaxed">
              Victory Mesona's diverse skill set spans{" "}
              <span className="text-[#FBB516] font-bold">
                {experienceYears} years
              </span>{" "}
              across business development, growth hacking, revenue operations,
              leadership, and operational excellence. Her ability to blend
              strategy with practical execution is her{" "}
              <span className="text-[#FBB516] font-bold">super power</span>.
              Victory is a strategic and innovative thinker and an exceptional
              doer!
            </p>

            {/* Experience Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto md:mx-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className=" backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-[#FBB516]">
                  {experienceYears}+
                </div>
                <div className="text-white">Years Experience</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-[#FBB516]">
                  {coreCompetencies.length}+
                </div>
                <div className="text-white">Core Competencies</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-3xl font-bold text-[#FBB516]">
                  {awards.length}+
                </div>
                <div className="text-white">Major Awards</div>
              </motion.div>
            </div>
            <Link to="/core-competencies">
            <Button variant="outline" className="md:mt-16 hover:cursor-pointer mt-8 text-[#FBB516] md:font-medium md:text-lg text-sm font-bold py-4 border-white/20 hover:bg-white/10">
              View Core Competencies
            </Button>
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block"
          >
            <img
              src="/tvm_studio_shot.webp"
              alt="Expertise and Recognition"
              className="rounded-2xl scale-x-[-1] shadow-2xl w-full h-auto object-cover"
              style={{
                filter:
                  "grayscale(1) brightness(1) sepia(1) hue-rotate(210deg) saturate(8)",
              }}
            />
          </motion.div>
        </motion.div>

    </div>
    </div>
  )
}
