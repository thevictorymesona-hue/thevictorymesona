import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useScrollToTop } from '@/hooks/useScrollToTop';
import {
  Mail,
  Send,
  //User,
  //MessageSquare,
  Linkedin,
  Twitter,
  MapPin,
  Phone,
} from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";

const ContactPage = () => {
    useScrollToTop(); // Call the hook here

  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   // Handle form submission logic here
  //   alert("Form submitted! (This is a placeholder)");
  // };

  return (
    <>
      <Helmet>
        <title>Contact - Victory Mesona</title>
        <meta
          name="description"
          content="Get in touch with Victory Mesona. Let's discuss collaborations, projects, or opportunities."
        />
      </Helmet>

      <div className="min-h-screen bg-[#2B2A6B] py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <div className="md:mt-0 mt-6 inline-flex items-center gap-2 bg-[#FBB516] text-white rounded-full px-6 py-2 mb-6 font-medium text-sm md:text-base shadow-lg hover:bg-[#2B2A6B] transition-colors">
              <Send size={18} />
              <span>Let's Connect</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Get In Touch
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
              Have a project in mind, a question, or just want to say hello? I'd
              love to hear from you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Contact Form */}
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-white p-4 md:p-10 rounded-xl shadow-lg border border-[#2B2A6B] text-[#2B2A6B]"
            >
              <h2 className="text-2xl font-semibold text-[#2B2A6B] mb-6">
                Send a Message
              </h2>

              {/* Embedded Google Form */}
             <div style={{ position: "relative", width: "100%", paddingTop: "500%" }}>
  <iframe
    src="https://docs.google.com/forms/d/e/1FAIpQLSey807_khfKGneVHxnWwhs-vHgoZCRrZGAf1UUJzuEtKMADew/viewform?embedded=true"
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      border: 0,
    }}
    frameBorder="0"
    marginHeight={0}
    marginWidth={0}
  >
    Loading…
  </iframe>
</div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200">
                <h3 className="text-xl font-semibold text-[#2B2A6B] mb-4">
                  Contact Details
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:victorymesona@example.com"
                    className="flex items-center group"
                  >
                    <Mail className="w-6 h-6 text-[#FBB516]  mr-3 group-hover:text-[#2B2A6B] transition-colors" />
                    <span className="text-slate-600 group-hover:text-slate-800 transition-colors">
                      thevictorymesona@gmail.com
                    </span>
                  </a>
                  <div className="flex items-center">
                    <Phone className="w-6 h-6 text-[#FBB516] mr-3 hover:text-[#2B2A6B] transition-colors" />
                    <span className="text-slate-600">(+234) 810 081 9573</span>
                  </div>
                  <div className="flex items-center ">
                    <MapPin className="w-6 h-6 text-[#FBB516] mr-3 hover:text-[#2B2A6B] transition-colors" />
                    <span className="text-slate-600">Lagos, Nigeria</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200">
                <h3 className="text-xl font-semibold text-slate-700 mb-4">
                  Connect on Social Media
                </h3>
                <div className="flex space-x-4">
                  <motion.a
                    href="https://www.linkedin.com/in/vicky-m-businessgrowth/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-3 bg-[#FBB516] rounded-full hover:bg-black transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-6 h-6 text-white" />
                  </motion.a>
                  <motion.a
                    href="https://x.com/vikitane"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="p-3 bg-[#FBB516] rounded-full hover:bg-black transition-colors"
                    aria-label="Twitter Profile"
                  >
                    <Twitter className="w-6 h-6 text-white" />
                  </motion.a>
                  {/* Add other social media links as needed */}
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200">
                <h3 className="text-xl font-semibold text-[#2B2A6B] mb-4">
                  Availability
                </h3>
                <p className="text-[#2B2A6B]">
                  I typically respond to inquiries within 24-48 hours during
                  business days.
                </p>
                <p className="text-sm text-[#2B2A6B] mt-2">
                  Monday - Friday: 9:00 AM - 6:00 PM (WAT)
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
