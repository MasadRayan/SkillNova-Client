import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { FaUser, FaTag, FaDollarSign, FaUsers, FaClock } from 'react-icons/fa';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';


const MyClasses = () => {
     useEffect(() => {
        document.title = "My Classes";
    }, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const { data: classes = [], isLoading, refetch } = useQuery({
        queryKey: ['myClasses', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/classes?email=${user.email}`);
            return res.data;
        },
        enabled: !!user?.email
    });

    if (isLoading) return <Loading />;

    const handleDelete = async (id) => {
        try {
            const result = await Swal.fire({
                title: 'Are you sure?',
                text: "This class will be permanently deleted!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#07A698',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!'
            });

            if (result.isConfirmed) {
                const res = await axiosSecure.delete(`/classes/${id}`);
                if (res.data.deletedCount > 0) {
                    Swal.fire('Deleted!', 'Your class has been deleted.', 'success');
                    refetch(); // if using react-query to refresh data
                }
            }
        } catch (error) {
            console.error("Delete error:", error);
            Swal.fire('Error', 'Something went wrong.', 'error');
        }
    };

    const handleDetails = (id) => {
        navigate(`/dashboard/ClassDetailsForTeacher/${id}`)
    }
    const handleUpdate = (id) => {
        navigate(`/dashboard/updateClass/${id}`)
    }


    return (
        <div className="p-4 md:p-8 md:pt-0 container mx-auto">
            <div className="text-center my-10">
                <p className="text-3xl md:text-5xl font-bold">
                    My <span className="text-[#07A698]">Classes</span>
                </p>
            </div>

            {classes.length === 0 ? (
                <div className="text-center pb-10">
                    <h2 className="text-xl font-semibold text-gray-500">
                        No classes found!
                    </h2>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {classes.map((classItem) => (
                        <motion.div
                            key={classItem._id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            whileHover={{ scale: 1.05 }}
                            className="bg-base-200  rounded-xl shadow hover:shadow-2xl transition flex flex-col justify-between"
                            data-aos="fade-up"
                            data-aos-duration="800"
                        >
                            <figure className="relative">
                                <img
                                    src={classItem.image}
                                    alt={classItem.title}
                                    className="w-full h-48 object-cover rounded-t-xl"
                                />
                                <span
                                    className={`absolute top-3 left-3 badge px-3 py-1 rounded-full text-xs ${classItem.status === 'approved'
                                        ? 'bg-green-500 text-white'
                                        : classItem.status === 'rejected'
                                            ? 'bg-red-500 text-white'
                                            : 'bg-yellow-500 text-white'
                                        }`}
                                >
                                    {classItem.status}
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
                                        <p className="text-xs  capitalize">{classItem.category}</p>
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
                                        <FaClock className="text-[#07A698]" /> {new Date(classItem.createdAt).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className="mt-4 flex justify-between gap-2">
                                    <button onClick={() => handleUpdate(classItem._id)} className="btn btn-sm bg-[#07A698] hover:bg-[#068a82] text-white flex-1">Update</button>
                                    <button onClick={() => handleDelete(classItem._id)} className="btn btn-sm btn-error flex-1">Delete</button>
                                    <button
                                        onClick={() => handleDetails(classItem._id)}
                                        disabled={classItem.status !== 'approved'}
                                        className={`btn btn-sm flex-1
                                            ${classItem.status !== 'approved'
                                                ? 'btn-disabled cursor-not-allowed opacity-50'
                                                : 'btn-outline'
                                            }`
                                        }
                                    >
                                        See Details
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                    ))}
                </div>
            )}

        </div>
    );
};

export default MyClasses;
