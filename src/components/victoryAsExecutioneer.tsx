// import React, { useState, useEffect } from 'react';
// import { motion, useAnimation, useInView } from 'framer-motion';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Separator } from '@/components/ui/separator';
// import { 
//   Globe, 
//   Users, 
//   TrendingUp, 
//   Award, 
//   Building, 
//   Heart,
//   Play,
//   ExternalLink,
//   MapPin,
//   Calendar,
//   Target,
//   Briefcase,
//   Sparkles,
//   ArrowRight
// } from 'lucide-react';

// const VictoryAsExecutioneer = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const controls = useAnimation();
//   const ref = React.useRef(null);
//   const inView = useInView(ref);

//   useEffect(() => {
//     if (inView) {
//       controls.start('visible');
//     }
//   }, [controls, inView]);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         duration: 0.6
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { y: 20, opacity: 0 },
//     visible: {
//       y: 0,
//       opacity: 1,
//       transition: {
//         duration: 0.5
//       }
//     }
//   };

//   const projects = [
//     {
//       title: "World's Largest Lesson Cambodia (2022)",
//       description: "Collaborated with AWS to deliver a learning experience for 1,000+ Cambodian children, fostering education and awareness.",
//       impact: "1,000+",
//       impactLabel: "Children Reached",
//       partner: "AWS",
//       category: "Education",
//       location: "Cambodia",
//       year: "2022",
//       icon: <Globe className="w-6 h-6" />,
//       hasVideo: true,
//       color: "from-blue-500 to-purple-600"
//     },
//     {
//       title: "Equipping Asia Pacific Youth with Entrepreneurial Skills For Growth",
//       description: "Led the International Labour Organization (ILO) funded project to deliver custom training across 9 countries in Asia empowering 20,000+ young people.",
//       impact: "20,000+",
//       impactLabel: "Youth Empowered",
//       partner: "ILO",
//       category: "Entrepreneurship",
//       location: "9 Countries",
//       year: "2023",
//       icon: <Users className="w-6 h-6" />,
//       hasLink: true,
//       color: "from-green-500 to-teal-600"
//     },
//     {
//       title: "Jobs4Youth MEA Regional Youth Speak Forum",
//       description: "As conference Manager, collaborated with key stakeholders to equip 400+ youths with critical skills to tackle unemployment. Main sponsor Microsoft and supported by the OSSAP SDGs Nigeria, Cowrywise, Civic Lab amongst others",
//       impact: "400+",
//       impactLabel: "Youth Equipped",
//       partner: "Microsoft",
//       category: "Employment",
//       location: "MEA Region",
//       year: "2023",
//       icon: <Briefcase className="w-6 h-6" />,
//       hasLink: true,
//       color: "from-yellow-500 to-orange-600"
//     },
//     {
//       title: "Healthcare Expansion Across Nigeria",
//       description: "Spearheaded growth initiatives from 1 to 36 states in 11 months, onboarding 1,000+ partners, including pharmacies, hospitals, and labs, to enhance healthcare access. Achieved 40% revenue increase by expanding market reach and strengthening strategic alliances.",
//       impact: "40%",
//       impactLabel: "Revenue Increase",
//       partner: "1,000+ Partners",
//       category: "Healthcare",
//       location: "Nigeria (36 States)",
//       year: "2023",
//       icon: <TrendingUp className="w-6 h-6" />,
//       hasInfographic: true,
//       color: "from-red-500 to-pink-600"
//     },
//     {
//       title: "The Filmakademie German-Nigerian Workshop",
//       description: "Program Manager in collaboration with Afrinolly. Oversaw the entire program delivery, managed participants integration, and itinerary in Nigeria from across 5+ countries and the shooting of the short film 'World Cup Ride'",
//       impact: "5+",
//       impactLabel: "Countries",
//       partner: "Afrinolly",
//       category: "Film & Media",
//       location: "Nigeria",
//       year: "2023",
//       icon: <Play className="w-6 h-6" />,
//       hasVideo: true,
//       color: "from-purple-500 to-indigo-600"
//     },
//     {
//       title: "Facebook for Creators Project (2018)",
//       description: "Led the implementation of the Facebook for Creators Project as the technical partner for Afrinolly training 3,000+ young people in digital tools for economic empowerment.",
//       impact: "3,000+",
//       impactLabel: "People Trained",
//       partner: "Facebook",
//       category: "Digital Skills",
//       location: "Nigeria",
//       year: "2018",
//       icon: <Sparkles className="w-6 h-6" />,
//       hasLink: true,
//       color: "from-blue-600 to-cyan-600"
//     },
//     {
//       title: "Light and Skills Initiative (2024)",
//       description: "A faith-based program empowering youth through on-demand skill acquisition and personal development.",
//       impact: "Active",
//       impactLabel: "Program",
//       partner: "Faith-Based",
//       category: "Youth Development",
//       location: "Nigeria",
//       year: "2024",
//       icon: <Award className="w-6 h-6" />,
//       color: "from-amber-500 to-yellow-600"
//     },
//     {
//       title: "Happy Child Project",
//       description: "Community development project supported over 50+ children in orphanages with educational materials and skill-building resources.",
//       impact: "50+",
//       impactLabel: "Children Supported",
//       partner: "Community",
//       category: "Community Development",
//       location: "Nigeria",
//       year: "2023",
//       icon: <Heart className="w-6 h-6" />,
//       color: "from-pink-500 to-rose-600"
//     },
//     {
//       title: "Proud to Be a Girl",
//       description: "A tailored training that has helped 100+ young women in technology and vocational skills",
//       impact: "100+",
//       impactLabel: "Women Empowered",
//       partner: "Women Empowerment",
//       category: "Technology & Skills",
//       location: "Nigeria",
//       year: "2023",
//       icon: <Users className="w-6 h-6" />,
//       color: "from-violet-500 to-purple-600"
//     }
//   ];

//   const stats = [
//     { value: "25,000+", label: "Lives Impacted", icon: <Users className="w-8 h-8" /> },
//     { value: "15+", label: "Countries", icon: <Globe className="w-8 h-8" /> },
//     { value: "50+", label: "Partners", icon: <Building className="w-8 h-8" /> },
//     { value: "40%", label: "Average Growth", icon: <TrendingUp className="w-8 h-8" /> }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
//       {/* Hero Section */}
//       <motion.section 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="relative overflow-hidden"
//       >
//         {/* <div className="absolute inset-0 bg-gradient-to-r from-[#2B2A6B] via-[#683795] to-[#2B2A6B] opacity-95"></div>
//         <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
//          */}
//          <div className="absolute inset-0 bg-gradient-to-r from-[#2B2A6B] via-[#683795] to-[#2B2A6B] opacity-95"></div>
// <div
//   className="absolute inset-0 opacity-30"
//   style={{
//     backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
//   }}
// ></div>

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2, duration: 0.8 }}
//             className="text-center"
//           >
//             <Badge className="mb-6 bg-[#FBB516] text-[#2B2A6B] hover:bg-[#FBB516]/90 text-lg px-6 py-2">
//               Impact Projects
//             </Badge>
//             <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
//               Victory As
//               <span className="block bg-gradient-to-r from-[#FBB516] to-[#F26B6B] bg-clip-text text-transparent">
//                 Executioneer
//               </span>
//             </h1>
//             <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
//               Transforming vision into measurable impact across continents, empowering communities through strategic execution and collaborative partnerships.
//             </p>
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4, duration: 0.6 }}
//               className="flex flex-col sm:flex-row gap-4 justify-center"
//             >
//               <Button 
//                 size="lg" 
//                 className="bg-[#FBB516] hover:bg-[#FBB516]/90 text-[#2B2A6B] font-semibold text-lg px-8 py-4 h-auto"
//               >
//                 View Past Projects
//                 <ArrowRight className="ml-2 w-5 h-5" />
//               </Button>
//               <Button 
//                 size="lg" 
//                 variant="outline" 
//                 className="border-white text-white hover:bg-white hover:text-[#2B2A6B] font-semibold text-lg px-8 py-4 h-auto"
//               >
//                 Download Portfolio
//                 <ExternalLink className="ml-2 w-5 h-5" />
//               </Button>
//             </motion.div>
//           </motion.div>
//         </div>
//       </motion.section>

//       {/* Stats Section */}
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.6, duration: 0.8 }}
//         className="py-16 bg-white"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {stats.map((stat, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
//                 className="text-center"
//               >
//                 <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#2B2A6B] to-[#683795] rounded-2xl mb-4 text-white">
//                   {stat.icon}
//                 </div>
//                 <div className="text-3xl md:text-4xl font-bold text-[#2B2A6B] mb-2">{stat.value}</div>
//                 <div className="text-gray-600 font-medium">{stat.label}</div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* Projects Section */}
//       <motion.section
//         ref={ref}
//         initial="hidden"
//         animate={controls}
//         variants={containerVariants}
//         className="py-20 bg-gradient-to-br from-slate-50 to-white"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <motion.div variants={itemVariants} className="text-center mb-16">
//             <h2 className="text-3xl md:text-5xl font-bold text-[#2B2A6B] mb-6">
//               Transformational Impact
//             </h2>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Each project represents a commitment to excellence, strategic thinking, and measurable outcomes that create lasting change.
//             </p>
//           </motion.div>

//           <div className="grid gap-8 md:gap-12">
//             {projects.map((project, index) => (
//               <motion.div
//                 key={index}
//                 variants={itemVariants}
//                 className="group"
//               >
//                 <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white">
//                   <div className="relative">
//                     <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
//                     <CardHeader className="relative pb-4">
//                       <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
//                         <div className="flex-1">
//                           <div className="flex items-center gap-3 mb-3">
//                             <div className={`p-3 rounded-xl bg-gradient-to-r ${project.color} text-white`}>
//                               {project.icon}
//                             </div>
//                             <div className="flex flex-wrap gap-2">
//                               <Badge variant="secondary" className="bg-[#2B2A6B]/10 text-[#2B2A6B]">
//                                 {project.category}
//                               </Badge>
//                               <Badge variant="outline" className="border-[#FBB516] text-[#FBB516]">
//                                 {project.year}
//                               </Badge>
//                             </div>
//                           </div>
//                           <CardTitle className="text-2xl md:text-3xl font-bold text-[#2B2A6B] mb-3 group-hover:text-[#683795] transition-colors">
//                             {project.title}
//                           </CardTitle>
//                           <CardDescription className="text-gray-700 text-lg leading-relaxed">
//                             {project.description}
//                           </CardDescription>
//                         </div>
                        
//                         <div className="lg:ml-8 flex-shrink-0">
//                           <div className="bg-gradient-to-br from-[#FBB516] to-[#F26B6B] rounded-2xl p-6 text-white text-center min-w-[180px]">
//                             <div className="text-3xl md:text-4xl font-bold mb-2">{project.impact}</div>
//                             <div className="text-sm font-medium opacity-90">{project.impactLabel}</div>
//                           </div>
//                         </div>
//                       </div>
//                     </CardHeader>
                    
//                     <CardContent className="pt-0">
//                       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                         <div className="flex flex-wrap gap-4 text-sm text-gray-600">
//                           <div className="flex items-center gap-1">
//                             <MapPin className="w-4 h-4" />
//                             {project.location}
//                           </div>
//                           <div className="flex items-center gap-1">
//                             <Calendar className="w-4 h-4" />
//                             {project.year}
//                           </div>
//                           <div className="flex items-center gap-1">
//                             <Target className="w-4 h-4" />
//                             {project.partner}
//                           </div>
//                         </div>
                        
//                         <div className="flex gap-2">
//                           {project.hasVideo && (
//                             <Button size="sm" variant="outline" className="border-[#2B2A6B] text-[#2B2A6B] hover:bg-[#2B2A6B] hover:text-white">
//                               <Play className="w-4 h-4 mr-2" />
//                               Video
//                             </Button>
//                           )}
//                           {project.hasLink && (
//                             <Button size="sm" variant="outline" className="border-[#FBB516] text-[#FBB516] hover:bg-[#FBB516] hover:text-white">
//                               <ExternalLink className="w-4 h-4 mr-2" />
//                               Link
//                             </Button>
//                           )}
//                           {project.hasInfographic && (
//                             <Button size="sm" variant="outline" className="border-[#683795] text-[#683795] hover:bg-[#683795] hover:text-white">
//                               <Target className="w-4 h-4 mr-2" />
//                               Infographic
//                             </Button>
//                           )}
//                         </div>
//                       </div>
//                     </CardContent>
//                   </div>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </motion.section>

//       {/* CTA Section */}
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 1, duration: 0.8 }}
//         className="py-20 bg-gradient-to-r from-[#2B2A6B] to-[#683795] relative overflow-hidden"
//       >
//         <div className="absolute inset-0 bg-black/20"></div>
//         <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
//             Ready to Transform Vision into Victory?
//           </h2>
//           <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
//             Let's collaborate to create impactful solutions that drive measurable change and sustainable growth.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Button 
//               size="lg" 
//               className="bg-[#FBB516] hover:bg-[#FBB516]/90 text-[#2B2A6B] font-semibold text-lg px-8 py-4 h-auto"
//             >
//               Start a Project
//               <ArrowRight className="ml-2 w-5 h-5" />
//             </Button>
//             <Button 
//               size="lg" 
//               variant="outline" 
//               className="border-white text-white hover:bg-white hover:text-[#2B2A6B] font-semibold text-lg px-8 py-4 h-auto"
//             >
//               View Case Studies
//               <ExternalLink className="ml-2 w-5 h-5" />
//             </Button>
//           </div>
//         </div>
//       </motion.section>
//     </div>
//   );
// };

// export default VictoryAsExecutioneer;

