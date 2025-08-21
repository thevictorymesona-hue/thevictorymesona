import { MessageCircle, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection: React.FC = () => {
  return (
    <>
      <section className="mb-12 py-12 px-2 sm:px-6 lg:px-8 lg:mt-20 bg-[#2B2A6B] border-t-black border-b-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-md md:text-4xl font-extrabold text-white mb-8">
              Partner with Victory to unlock your organization’s growth potential. Let’s build strategies that deliver transformative results today!
            </h2>
            <div className="flex flex-wrap justify-center items-center md:gap-4 gap-2">
              <Link to="https://bit.ly/ChatWithTVM">
                <button className=" flex text-center justify-center items-center hover:bg-white bg-white text-[#2B2A6B] hover:text-[#FBB516] font-bold md:py-4 py-2 md:px-6 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg border-white border">
                <MessageCircle className="w-4 h-4 mr-2" />
                  Send a message
                </button>
              </Link>
               <Link to="https://tvmcircle.substack.com/">
                <button className="flex items-center justify-center hover:bg-white bg-[#FBB516] text-white hover:text-[#FBB516] font-bold md:py-4 py-2 md:px-6 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg border-transparent border">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Join TVM Circle
                </button>
              </Link>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
};

export default CTASection;