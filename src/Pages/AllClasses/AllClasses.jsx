import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FaDollarSign, FaUsers, FaClock } from 'react-icons/fa';
import { motion } from 'framer-motion';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import { useNavigate } from 'react-router';

const AllClasses = () => {
    useEffect(() => {
        document.title = "All Classes";
    }, []);
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [page, setPage] = useState(0);

    // Fetch paginated classes
    const { data: paginatedData = {}, isLoading } = useQuery({
        queryKey: ['allClasses', page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/classes-paginated?page=${page}`);
            return res.data;
        }
    });

    if (isLoading) {
        return <Loading />;
    }

    const classes = paginatedData.data || [];
    const totalPages = Math.ceil((paginatedData.total || 0) / (paginatedData.limit || 9));

    // Filter only approved classes
    const approvedClasses = classes.filter(cls => cls.status === 'approved');

    const handleDetails = (id) => {
        navigate(`/my-class/${id}`);
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h2 className="text-3xl font-bold mb-8 text-center">All <span className='text-[#07A698]'>Classes</span></h2>

            {approvedClasses.length === 0 ? (
                <p className="text-center text-lg text-gray-600">No classes available on this page.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {approvedClasses.map((classItem) => (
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
                            </figure>

                            <div className="p-4 flex flex-col flex-grow space-y-2">
                                <h2 className="text-lg font-bold line-clamp-2">{classItem.title}</h2>

                                <div className="flex items-center gap-3 mt-2">
                                    <img
                                        src={classItem.teacherPhoto}
                                        alt={classItem.name}
                                        referrerPolicy='no-referrer'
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
                                    <div className="flex items-center gap-2 col-span-2">
                                        <FaClock className="text-[#07A698]" /> {new Date(classItem.createdAt).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className="mt-4 flex justify-between gap-2">
                                    <button
                                        className='btn bg-[#07A698]'
                                        onClick={() => handleDetails(classItem._id)}
                                    >
                                        See Details
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {totalPages >= 1 && (
                <div className="flex justify-center mt-10 gap-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i)}
                            className={`btn btn-sm ${page === i ? 'bg-[#07A698] text-white' : 'btn-outline'}`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AllClasses;
