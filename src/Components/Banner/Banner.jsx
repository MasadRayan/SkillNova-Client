import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';
import { Link } from 'react-router';
import { motion } from 'framer-motion';

import girlImage from '../../assets/hero-img.png';
import image2 from '../../assets/hero-img-3.png';
import bannerImage from '../../assets/hero-men-3.png';
import bg from '../../assets/hero-shape-13.png';

const Banner = () => {
    return (
        <div className='mb-10'>
            <Swiper
                slidesPerView={1}
                spaceBetween={30}
                loop={true}
                autoplay={{ delay: 3000 }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Pagination, Navigation]}
                className="mySwiper"
            >

                {/* Slide 1 */}
                <SwiperSlide>
                    <section
                        className="rounded-3xl py-16 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${bg})` }}
                    >
                        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                            {/* Left content */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                                    Best <span className="bg-[#07A698] text-white px-2 py-1 rounded-lg">Online</span> Platform to Learn Everything
                                </h1>
                                <p className="mt-4 text-gray-600">
                                    Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit.
                                </p>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="mt-6 btn bg-[#07A698] text-white hover:bg-[#069182] py-4"
                                >
                                    All Classes
                                </motion.button>
                            </motion.div>

                            {/* Right image */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <img
                                    src={girlImage}
                                    alt="Student"
                                    className="w-full max-w-sm mx-auto"
                                />
                            </motion.div>
                        </div>
                    </section>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    <section
                        className="py-20 px-4 rounded-2xl bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${bg})` }}
                    >
                        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center justify-center">

                            {/* Text Right */}
                            <motion.div
                                initial={{ opacity: 0, y: -30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
                                    Discover New Skills at Your Own Pace
                                </h2>
                                <p className="mt-4 text-gray-600">
                                    Our curated courses are designed to help you grow step-by-step. Learn from top instructors and build real-world skills.
                                </p>
                                <div className="mt-6">
                                    <button className="bg-[#07A698] text-white hover:bg-[#069182] btn py-4">
                                        All Classes
                                    </button>
                                </div>
                            </motion.div>

                            {/* Image Left */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <img
                                    src={image2}
                                    className="rounded-3xl h-[400px] object-cover mx-auto"
                                    alt="Skills"
                                />
                            </motion.div>


                        </div>
                    </section>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                    <div
                        className="w-full rounded-2xl py-20 px-6 flex items-center justify-center bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${bg})` }}
                    >
                        <div className="max-w-7xl w-full grid md:grid-cols-2 items-center gap-12">
                            {/* Left Content */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                                    Level Up Your <span className="text-[#07A698]">Skills</span> with Expert Mentors
                                </h1>
                                <p className="mt-4 text-gray-600 text-lg">
                                    Empower your future with top-notch learning experiences — anytime, anywhere.
                                </p>

                                <motion.div
                                    className="mt-6 flex gap-4"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3, duration: 0.5 }}
                                >
                                    <Link to={''} className="bg-[#07A698] text-white btn py-4 text-base font-semibold hover:bg-[#069182] transition">
                                        All Classes
                                    </Link>
                                </motion.div>
                            </motion.div>

                            {/* Right Image */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="w-full flex justify-center"
                            >
                                <img
                                    src={bannerImage}
                                    alt="Learning Girl"
                                    className="h-[400px] object-contain"
                                />
                            </motion.div>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>
        </div>
    );
};

export default Banner;
