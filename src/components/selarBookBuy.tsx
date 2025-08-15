import {
  ExternalLink,
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  Users,
  DollarSign,
} from "lucide-react";

const TVMBooksAndCourses = () => {
  const courses = [
    {
      title: "Mastering Time Management Tips and Tricks",
      description:
        "Unlock the secrets to effective time management! Discover practical tips and tricks to master your time, boost productivity, and achieve your goals. Let's make every moment count.",
      link: "https://selar.com/71s613",
      icon: <Clock className="w-6 h-6" />,
      image: "/mastering_time_mgt.png",
    },
    {
      title: "Closing Sales",
      description:
        "Learn the art of closing sales with finesse! Explore proven techniques and strategies to seal the deal confidently and successfully. Elevate your sales game and achieve lasting success",
      link: "https://selar.com/10705u",
      icon: <Target className="w-6 h-6" />,
      image: "/closing_sales.png",
    },
    {
      title: "Handling Rejections",
      description:
        "Dealing with rejection in Business is tough. Let's explore ways to bounce back stronger and grow through setbacks. Find support, tips, and strategies to navigate rejection with resilience.",
      link: "https://selar.com/7qw673",
      icon: <TrendingUp className="w-6 h-6" />,
      image: "/handling_rejection.png",
    },
    {
      title: "Optimizing Your Customer Life Time",
      description:
        "Maximize the lifetime value of your customers! Explore strategies to enhance the entire customer journey, fostering lasting relationships and ensuring sustained business success. Elevate your approach to customer satisfaction and loyalty.",
      link: "https://selar.com/hla071",
      icon: <Users className="w-6 h-6" />,
      image: "/optimizing_customer_life_time.png",
    },
    {
      title: "Value Based Selling",
      description:
        "Unlock the key to success with value-based selling! Explore strategies that prioritize customer needs, build lasting relationships, and elevate your sales game. Learn how delivering value leads to impactful, win-win transactions.",
      link: "https://selar.com/216g1a",
      icon: <DollarSign className="w-6 h-6" />,
      image: "/value_based.png",
    },
  ];

  const handleLinkClick = (url: string | URL | undefined) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen md:mt-24 mt-16 bg-[#2B2A6B] to-blue-50 p-6">
      <div className="max-w-full mx-auto">
        {/* Header */}
        {/* <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Get Books and Resources from TVM
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full"></div>
        </div> */}

        {/* Book Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 justify-center items-center">
          <div className="bg-[#2B2A6B]  md:p-8 p-4 mb-12  rounded-2xl shadow-xl border border-gray-100">
            <div className="flex items-center mb-6">
              <BookOpen className="w-8 h-8 text-white mr-3" />
              <h2 className="text-3xl font-bold text-[#FBB516]">
                Growth From Anywhere
              </h2>
            </div>
            <img
              src="/book_cover.jpg"
              alt="Growth From Anywhere Book Cover"
              className="md:hidden block w-full h-auto rounded-lg shadow-lg mb-4"
            />

            <div className="prose max-w-none md:text-lg text-xs leading-relaxed">
              <p className="md:text-lg font-bold text-white leading-relaxed mb-6">
                Growth isn't a luxury. It's not a buzzword. And it's definitely
                not one-size-fits-all. It's a way of life.
              </p>

              <p className="text-white mb-4">
                In Growth From Anywhere, Victory Mesona shows that growth
                doesn't start when conditions are perfect. It starts right where
                you are. Through raw stories, actionable strategies, and real
                tools, she helps you build the muscle for excellence, make peace
                with doubt, and take bold steps that move you forward even when
                it's painful.
              </p>

              <p className="text-white mb-4">
                This book is for growing people, ambitious, hopeful, and
                sometimes overwhelmed who want to grow in real, practical ways:
                in their mindset, their career, and their business.
              </p>

              <p className="text-white mb-4">
                The idea is simple: growth doesn't need to be dramatic, perfect,
                or staged for social media. It also doesn't need to look like
                what you imagined or have seen elsewhere. It happens in small
                moments, daily decisions, and intentional actions — from
                anywhere you are right now.
              </p>

              <p className="text-white mb-8">
                This is for people looking to grow in business, career, and
                life.
              </p>
            </div>

            <button
              onClick={() => handleLinkClick("https://selar.com/1hit04")}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              Get the Book
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
          <img
            src="/book_cover.jpg"
            alt="Growth From Anywhere Book Cover"
            className="hidden md:block w-full h-auto rounded-lg shadow-lg"
          />
        </div>

        {/* Courses Section */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-[#2B2A6B] rounded-2xl shadow-xl border border-gray-100 overflow-hidden transition-transform transform hover:-translate-y-1"
            >
              <div className="md:flex">
                {/* Course Image */}
                <img
                  src={course.image}
                  alt={course.title}
                  className="md:w-1/2 w-full object-cover h-full"
                />

                {/* Course Details */}
                <div className="md:p-6 p-2 flex flex-col justify-between flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg text-purple-600">
                      {course.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {course.title}
                    </h3>
                  </div>

                  <p className="text-gray-200 mb-6 md:text-sm text-xs leading-relaxed">
                    {course.description}
                  </p>

                  <button
                    onClick={() => handleLinkClick(course.link)}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-md flex items-center gap-2 text-sm self-start"
                  >
                    Get Course
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default TVMBooksAndCourses;
