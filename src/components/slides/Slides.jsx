import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Slides = () => {
    return (
        <div className="bg-gray-50 min-h-screen">
            <main className="pt-8">
                <div className="container mx-auto px-0 md:px-4">
                    <h2 className="text-4xl font-extrabold text-center mb-8 text-gray-900">
                        An opportunity to enrich your career
                    </h2>

                    {/* Swiper Slider */}
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={true}
                        slidesPerView={1}
                        spaceBetween={0}
                        className="shadow-2xl rounded-none md:rounded-xl overflow-hidden h-96 md:h-[60vh] lg:h-[70vh]"
                    >
                        {/* Slide 1 */}
                        <SwiperSlide>
                            <div className="bg-gradient-to-br from-indigo-700 to-purple-500 flex items-center justify-center h-full">
                                <div className="text-center p-8 max-w-2xl">
                                    <span className="pb-4 text-sm font-semibold uppercase tracking-widest bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                                        Find Your Perfect Career Path
                                    </span>
                                    <h3 className="pb-4 text-4xl md:text-6xl font-extrabold mt-3 mb-4 text-white drop-shadow-lg">
                                        Guidance for Students
                                    </h3>
                                    <p className="pb-4 text-lg text-indigo-100 mb-6">
                                        Discover your strengths, explore industries, and choose the right courses to build a successful future.
                                    </p>
                                    <button className="px-8 py-3 bg-white text-indigo-800 font-bold rounded-full shadow-lg hover:bg-gray-100 transition">
                                        Start Career Assessment
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* Slide 2 */}
                        <SwiperSlide>
                            <div className="bg-gradient-to-r from-teal-500 to-blue-500 flex items-center justify-center h-full">
                                <div className="text-center p-8 max-w-2xl">
                                    <span className="pb-4 text-sm font-semibold uppercase tracking-widest bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                                        Bridge the Gap from Campus to Career
                                    </span>
                                    <h3 className="pb-4 text-4xl md:text-6xl font-extrabold mt-3 mb-4 text-white drop-shadow-lg">
                                        Support for Graduates
                                    </h3>
                                    <p className="pb-4 text-lg text-teal-100 mb-6">
                                        Get expert advice, skill-building resources, and personalized job search strategies to land your first dream job.
                                    </p>
                                    <button className="pb-4 px-8 py-3 bg-white text-teal-800 font-bold rounded-full shadow-lg hover:bg-gray-100 transition">
                                        Explore Opportunities
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>

                        {/* Slide 3 */}
                        <SwiperSlide>
                            <div className="bg-gradient-to-tl from-rose-500 to-violet-600 flex items-center justify-center h-full">
                                <div className="text-center p-8 max-w-2xl">
                                    <span className="pb-4 text-sm font-semibold uppercase tracking-widest bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                                        Advance Your Career with Confidence
                                    </span>
                                    <h3 className="pb-4 text-4xl md:text-6xl font-extrabold mt-3 mb-4 text-white drop-shadow-lg">
                                        For Working Professionals
                                    </h3>
                                    <p className="pb-4 text-lg text-rose-100 mb-6">
                                        Upskill, switch careers, or move up the corporate ladder with tailored guidance and mentoring from experts.
                                    </p>
                                    <button className="pb-4 px-8 py-3 bg-white text-violet-800 font-bold rounded-full shadow-lg hover:bg-gray-100 transition">
                                       Book a Session
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </main>

            {/* Extra Styles for arrows/dots */}
            <style>{`
        .swiper-button-next, .swiper-button-prev {
          color: white !important;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4));
        }
        .swiper-pagination-bullet-active {
          background: #ffffff !important;
        }
      `}</style>
        </div>
    );
}

export default Slides;
