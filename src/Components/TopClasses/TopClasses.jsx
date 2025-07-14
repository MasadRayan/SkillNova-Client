import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import { motion } from 'framer-motion';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import { useNavigate } from 'react-router';

const TopClasses = () => {
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate()

    // Fetch all classes
    const { data: classes = [], isLoading } = useQuery({
        queryKey: ['topClasses'],
        queryFn: async () => {
            const res = await axiosSecure.get('/classes');
            return res.data;
        }
    });

    if (isLoading) return <Loading />;

    // Filter top 4 by totalEnrollment descending
    const topClasses = classes
        .sort((a, b) => (b.totalEnrollment || 0) - (a.totalEnrollment || 0))
        .slice(0, 5);

    const handleSeeDetails = (id) => {
        navigate(`/my-class/${id}`)
    }

    return (
        <section className="py-16 text-center max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-2 text-gray-800">
                Top <span className="text-[#07A698]">Enrolled</span> Classes
            </h2>
            <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
                Discover our most popular classes loved by students around the globe.
            </p>

            <Swiper
                modules={[Autoplay]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                }}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 4 }
                }}
            >
                {topClasses.map((classItem) => (
                    <SwiperSlide key={classItem._id}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.5 }}
                            className="bg-base-200 rounded-xl shadow-lg hover:shadow-2xl p-4 flex flex-col justify-between h-[550px]"
                        >
                            <img
                                src={classItem.image}
                                alt={classItem.title}
                                className="w-full h-48 object-cover rounded-lg mb-4"
                            />
                            <h3 className="text-lg font-bold mb-2">{classItem.title}</h3>

                            <div className="flex items-center gap-3 mb-2">
                                <img
                                    src={classItem.teacherPhoto}
                                    alt={classItem.name}
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                                <div>
                                    <p className="font-medium">{classItem.name}</p>
                                    <p className="text-xs text-gray-500">{classItem.category}</p>
                                </div>
                            </div>

                            <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                                {classItem.description.slice(0, 80)}...
                            </p>

                            <div className="grid grid-cols-2 text-sm gap-2 mb-3">
                                <div className="flex items-center gap-1">
                                    💵 ${classItem.price}
                                </div>
                                <div className="flex items-center gap-1">
                                    👥 Enrolled: {classItem.totalEnrollment}
                                </div>
                                <div className="flex items-center gap-1 col-span-2">
                                    📝 Assignments: {classItem.totalAssignments} | Submissions: {classItem.totalSubmissions}
                                </div>
                                <div className="flex items-center gap-1 col-span-2">
                                    ⏳ Started: {new Date(classItem.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                            <button onClick={() => handleSeeDetails(classItem._id)} className='mt-2 btn bg-[#07A698] text-white'>See Details</button> 

                        </motion.div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default TopClasses;
