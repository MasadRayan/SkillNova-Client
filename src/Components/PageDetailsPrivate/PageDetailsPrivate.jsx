import React from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { FaUser, FaTag, FaDollarSign, FaClock, FaUsers } from 'react-icons/fa';
import { motion } from 'framer-motion';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../Loading/Loading';

const PageDetailsPrivate = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();

    const { data: course, isLoading } = useQuery({
        queryKey: ['classDetails', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/my-class/${id}`);
            return res.data;
        }
    });

    if (isLoading) return <Loading />;

    return (
        <div className="container mx-auto p-4 md:p-8 ">
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left main content */}
                <div className="lg:col-span-2 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="bg-base-200 p-6 rounded-xl shadow"
                    >
                        <img 
                            src={course.image} 
                            alt={course.title} 
                            className="rounded-xl w-full h-72 object-cover mb-6"
                        />
                        <span className={`badge ${course.status === 'approved' 
                            ? 'bg-green-500 text-white'
                            : course.status === 'rejected'
                            ? 'bg-red-500 text-white'
                            : 'bg-yellow-500 text-white'
                        }`}>
                            {course.status}
                        </span>

                        <h2 className="text-3xl font-bold mt-4">{course.title}</h2>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                            <div className="flex items-center gap-2">
                                <FaUser className="text-[#07A698]" />
                                <span>{course.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaTag className="text-[#07A698]" />
                                <span>{course.category}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaClock className="text-[#07A698]" />
                                <span>{new Date(course.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <h3 className="text-xl font-semibold mb-2">Description</h3>
                            <p className="text-sm leading-relaxed text-gray-700">
                                {course.description}
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Right side info & actions */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                >
                    <div className="bg-base-200 p-6 rounded-xl shadow space-y-4">

                        <div className="space-y-2 text-sm">
                            <p className='text-center text-3xl mb-5 font-bold'>Course Details</p>
                            <p className='py-2'><FaUser className="inline text-[#07A698] mr-2" /> Instructor: {course.name}</p>
                            <div className='divider'></div>
                            <p className='py-2'><FaUsers className="inline text-[#07A698] mr-2" /> Enrolled: {course.totalEnrollment}</p>
                            <div className='divider'></div>
                            <p className='py-2'><FaTag className="inline text-[#07A698] mr-2" /> Category: {course.category}</p>
                            <div className='divider'></div>
                            <p className='py-2'><FaDollarSign className="inline text-[#07A698] mr-2" /> Fee: ${course.price}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default PageDetailsPrivate;
