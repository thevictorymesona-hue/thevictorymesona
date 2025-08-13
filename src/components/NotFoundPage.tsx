import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  ArrowLeft, 
  Compass, 
  MapPin,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
  Award,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Globe
} from 'lucide-react';

const NotFoundPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [floatingElements, setFloatingElements] = useState<Array<{id: number, x: number, y: number, size: number, delay: number, duration: number}>>([]);
  const navigate = useNavigate();

  // Generate floating elements for background animation
  useEffect(() => {
    const elements = Array.from({ length: 20 }, (_, i): {id: number, x: number, y: number, size: number, delay: number, duration: number} => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
    }));
    setFloatingElements(elements);
  }, []);

  const handleNavigation = (path: string) => {
    setIsLoading(true);
    // Simulate navigation delay
    setTimeout(() => {
      navigate(path);
      setIsLoading(false);
    }, 1000);
  };

  const quickLinks = [
    {
      title: "Impact Projects",
      description: "Explore transformative initiatives across continents",
      icon: <Globe className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      path: "/executioneer"
    },
    {
      title: "Expertise & Skills",
      description: "Discover 7+ years of proven business excellence",
      icon: <Target className="w-6 h-6" />,
      color: "from-purple-500 to-violet-500",
      path: "/strategist"
    },
    {
      title: "Growth Strategies",
      description: "Learn about market expansion and business development",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      path: "https://bit.ly/ChatWithTVM"
    },
    {
      title: "Leadership Journey",
      description: "Explore team leadership and mentorship experience",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-500 to-amber-500",
      path: "/founder"
    }
  ];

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
        duration: 0.5
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      x: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingElements.map((element) => (
          <motion.div
            key={element.id}
            className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-xl"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              width: `${element.size}px`,
              height: `${element.size}px`,
            }}
            variants={floatingVariants}
            animate="animate"
            transition={{
              delay: element.delay,
              duration: element.duration,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* 404 Number */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="relative inline-block">
              <motion.h1 
                className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                404
              </motion.h1>
              <motion.div
                className="absolute -top-4 -right-4"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Sparkles className="w-8 h-8 text-yellow-400" />
              </motion.div>
            </div>
          </motion.div>

          {/* Main Message */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Oops! This Page Went on an Adventure
            </h2>
            <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
              Looks like this page decided to explore new opportunities, just like Victory's strategic mindset! 
              Let's navigate you back to where the magic happens.
            </p>
            <div className="flex items-center justify-center gap-2 text-gray-400">
              <MapPin className="w-5 h-5" />
              <span>You are here, but the content is somewhere else</span>
            </div>
          </motion.div>

          {/* Navigation Options */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavigation('/')}
                disabled={isLoading}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 inline-flex items-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <Home className="w-5 h-5" />
                )}
                Go Home
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.history.back()}
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all duration-300 inline-flex items-center gap-2 border border-white/20"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </motion.button>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center justify-center gap-2">
              <Compass className="w-6 h-6 text-yellow-400" />
              Explore Victory's Impact
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {quickLinks.map((link, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group cursor-pointer"
                  onClick={() => handleNavigation(link.path)}
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 h-full">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${link.color} shadow-lg group-hover:scale-110 transition-transform`}>
                        {link.icon}
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                          {link.title}
                        </h4>
                        <p className="text-gray-300 text-sm mb-3">
                          {link.description}
                        </p>
                        <div className="flex items-center gap-1 text-yellow-400 text-sm font-medium">
                          <span>Explore</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Professional Touch */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Lightbulb className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">
                Strategic Thinking Meets Execution
              </h3>
            </div>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Just like Victory's approach to business challenges, every detour is an opportunity to discover new paths to success. 
              Let's redirect this journey toward meaningful impact.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
              <Award className="w-4 h-4" />
              <span>7+ Years of Proven Excellence</span>
              <span>•</span>
              <span>Strategic Innovation</span>
              <span>•</span>
              <span>Operational Excellence</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;