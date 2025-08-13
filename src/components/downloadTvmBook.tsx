import { Link } from "react-router-dom";

const BookCTA: React.FC = () => {
  return (
    <>
      <section className="mb-12 py-8 px-4 sm:px-6 lg:px-8 lg:mt-20 mt-12 bg-[#2B2A6B] border-t-black border-b-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-xl md:text-4xl font-extrabold text-white mb-8">
              GET MY BOOK "Growth From Anywhere”

            </h2>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <Link to="/download_tvm-book" >
                <button className="hover:bg-white bg-[#FBB516] text-white hover:text-[#FBB516] font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg border border-transparent">
                  Download Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BookCTA;