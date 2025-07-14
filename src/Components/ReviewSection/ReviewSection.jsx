import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import { motion } from 'framer-motion';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import Loading from '../../Components/Loading/Loading';

export default function ReviewSection() {
    const axiosSecure = useAxiosSecure();

    const { data: reviews = [], isLoading } = useQuery({
        queryKey: ['reviews'],
        queryFn: async () => {
            const res = await axiosSecure.get('/reviews');
            return res.data;
        }
    });

    if (isLoading) return <Loading />;

    // Minimum number of slides needed for loop to work properly
    const loopEnabled = reviews.length >= 3;

    return (
        <section className="py-16 text-center">
            <div className="mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-extrabold mb-2">
                    What our students are saying
                </h2>
                <p className=" mb-10 max-w-2xl mx-auto">
                    Hear real feedback from learners who've taken our courses and grown their skills & careers.
                </p>

                <div className="relative px-10">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop={true}
                        
                        centeredSlides={true}
                        autoplay={{
                            delay: 2000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            768: { slidesPerView: 3 },
                            1024: { slidesPerView: 5 }
                        }}
                    >
                        {reviews.map((review) => (
                            <SwiperSlide key={review._id}>
                                {({ isActive }) => (
                                    <motion.div
                                        initial={{ scale: 0.95, opacity: 0.5 }}
                                        animate={{
                                            scale: isActive ? 1.05 : 0.95,
                                            opacity: isActive ? 1 : 0.5
                                        }}
                                        transition={{ duration: 0.4 }}
                                        className="bg-white rounded-xl shadow-xl p-6 text-left flex flex-col justify-between border border-gray-200 h-full"
                                    >
                                        <p className="text-gray-700 italic text-sm mb-6 leading-relaxed line-clamp-4">
                                            {review.description}
                                        </p>
                                        <hr className="border-dotted border-t-2 border-gray-300 mb-4" />
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={review.reviewerImage}
                                                alt={review.reviewerName}
                                                className="w-8 h-8 rounded-full object-cover"
                                            />
                                            <div>
                                                <h4 className="font-semibold text-gray-900 text-sm">
                                                    {review.reviewerName}
                                                </h4>
                                                <span className="text-xs text-gray-500">
                                                    {review.reviewerEmail}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}