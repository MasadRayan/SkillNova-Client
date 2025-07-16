import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FaDollarSign, FaUsers, FaClock } from 'react-icons/fa';

import { ScrollRestoration, useNavigate } from 'react-router';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';

const EnrolledClasses = () => {
    useEffect(() => {
        document.title = "Enrolled Classes";
    }, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const { data: classes = [], isLoading } = useQuery({
        queryKey: ['myEnrolledClasses', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/myEnrolledClasses?email=${user.email}`);
            return res.data;
        },
        enabled: !!user?.email
    });

    if (isLoading) return <Loading />;

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold mb-8 text-center">My Enrolled Classes</h2>

            {
                classes.length === 0 ? (
                    <p className="text-center text-gray-500">You haven't enrolled in any classes yet.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {classes.map((classItem) => (
                            <motion.div
                                key={classItem._id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                whileHover={{ scale: 1.05 }}
                                className="bg-base-200 rounded-xl shadow hover:shadow-2xl transition flex flex-col justify-between"
                            >
                                <figure className="relative">
                                    <img
                                        src={classItem.image}
                                        alt={classItem.title}
                                        className="w-full h-48 object-cover rounded-t-xl"
                                    />
                                    <span
                                        className="absolute top-3 left-3 badge px-3 py-1 rounded-full text-xs bg-green-500 text-white"
                                    >
                                        Enrolled
                                    </span>
                                </figure>

                                <div className="p-4 flex flex-col flex-grow space-y-2">
                                    <h2 className="text-lg font-bold line-clamp-2">{classItem.title}</h2>

                                    <div className="flex items-center gap-3 mt-2">
                                        <img
                                            src={classItem.teacherPhoto}
                                            alt={classItem.name}
                                            className="w-10 h-10 rounded-full object-cover"
                                        />
                                        <div>
                                            <p className="font-medium">{classItem.name}</p>
                                            <p className="text-xs capitalize">{classItem.category}</p>
                                        </div>
                                    </div>

                                    <p className="text-sm line-clamp-3">
                                        {classItem.description.slice(0, 80)}...
                                    </p>

                                    <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                                        <div className="flex items-center gap-2">
                                            <FaDollarSign className="text-[#07A698]" /> ${classItem.price}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaUsers className="text-[#07A698]" /> Enrolled: {classItem.totalEnrollment}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaClock className="text-[#07a698]" /> {new Date(classItem.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>

                                    <div className="mt-4">
                                        <button
                                            onClick={() => navigate(`/dashboard/myEnrolledClass/${classItem._id}`)}
                                            className="btn  w-full bg-[#07a698]"
                                        >
                                            Continue
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )
            }
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default EnrolledClasses;
