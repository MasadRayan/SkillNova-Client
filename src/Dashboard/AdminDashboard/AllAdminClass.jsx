import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import { useNavigate } from 'react-router';


const AllAdminClass = () => {
     useEffect(() => {
            document.title = "All Classes";
        }, []);
    const axiosSecure = useAxiosSecure();
    const [page, setPage] = useState(0);
    const navigate = useNavigate()

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['adminClasses', page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/classes-paginated?page=${page}`);
            return res.data;
        }
    });

    const handleStatusUpdate = async (id, status) => {
        try {
            const result = await Swal.fire({
                title: `Are you sure?`,
                text: `You want to ${status} this class.`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#07A698",
                cancelButtonColor: "#d33",
                confirmButtonText: `Yes, ${status} it!`
            });

            if (result.isConfirmed) {
                await axiosSecure.patch(`/myClass/${id}`, { status });
                Swal.fire(
                    `${status[0].toUpperCase() + status.slice(1)}!`,
                    `Class has been ${status}.`,
                    status === "approved" ? "success" : "info"
                );
                refetch();
            }
        } catch (err) {
            console.error("Status update failed:", err);
            Swal.fire("Error", "Something went wrong.", "error");
        }
    };

    const handleProgress = (id) => {
        navigate(`/dashboard/ClassDetailsForTeacher/${id}`)
    }

    if (isLoading) {
        return <Loading />;
    }

    const totalPages = Math.ceil(data?.total / data?.limit);

    return (
        <div className="overflow-x-auto p-4">
            <h2 className="text-2xl font-bold mb-6 text-center">All Classes</h2>

            {data?.data?.length === 0 ? (
                <p className="text-center text-lg text-gray-600">No classes found.</p>
            ) : (
                <table className="table w-full bg-base-200 rounded-xl">
                    <thead>
                        <tr className="text-center">
                            <th>Title</th>
                            <th>Image</th>
                            <th>Email</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.data?.map(classItem => (
                            <tr key={classItem._id} className="text-center hover:bg-base-300 transition">
                                <td>{classItem.title}</td>
                                <td>
                                    <img
                                        src={classItem.image}
                                        alt={classItem.title}
                                        className="w-16 h-12 l mx-auto object-cover"
                                    />
                                </td>
                                <td>{classItem.email}</td>
                                <td>{classItem.category}</td>
                                <td>
                                    <span className={`badge capitalize ${classItem.status === 'approved' ? 'badge-success' :
                                        classItem.status === 'rejected' ? 'badge-error' :
                                            'badge-warning text-white'
                                        }`}>
                                        {classItem.status || 'pending'}
                                    </span>
                                </td>
                                <td className="flex justify-center gap-2">
                                    <button
                                        onClick={() => handleStatusUpdate(classItem._id, "approved")}
                                        className="btn btn-sm bg-[#07A698] hover:bg-[#068a82] text-white"
                                    >
                                        Approve
                                    </button>
                                    <button
                                        onClick={() => handleStatusUpdate(classItem._id, "rejected")}
                                        className="btn btn-sm btn-error text-white"
                                    >
                                        Reject
                                    </button>
                                    <button
                                        onClick={() => handleProgress(classItem._id)}
                                        disabled={classItem.status !== 'approved'}
                                        className={`btn btn-sm btn-info text-white 
                                        ${classItem.status !== 'approved' ? 'btn-disabled cursor-not-allowed opacity-50' : ''}`}
                                    >
                                        See Progress
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {/* Pagination */}
            {totalPages >= 1 && (
                <div className="flex justify-center mt-6 gap-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i )}
                            className={`btn btn-xs ${page === i  ? 'bg-[#07A698] text-white' : ''}`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AllAdminClass;
