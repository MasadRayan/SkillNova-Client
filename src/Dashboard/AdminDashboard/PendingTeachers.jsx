import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { FaCheck, FaTimes } from 'react-icons/fa';
import Loading from '../../Components/Loading/Loading';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const PendingTeachers = () => {
     useEffect(() => {
            document.title = "Teachers Request";
        }, []);
    const axiosSecure = useAxiosSecure();
    const [page, setPage] = useState(1);
    const limit = 10;

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['pendingTeachers', page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/teachers/pending?page=${page}&limit=${limit}`);
            return res.data;
        }
    });

    const pendingTeachers = data?.pendingTeachers || [];
    const totalPages = Math.ceil((data?.total || 0) / limit);

    const updateStatus = async (id, email, status) => {
        try {
            const result = await Swal.fire({
                title: 'Are you sure?',
                text: `You are about to ${status} this teacher.`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#07A698',
                cancelButtonColor: '#d33',
                confirmButtonText: `Yes, ${status} it!`,
                cancelButtonText: 'Cancel'
            });

            if (result.isConfirmed) {
                const res = await axiosSecure.patch(`/teachers/${id}/status`, { status });
                if (res.data.modifiedCount > 0) {
                    const newRole = status === "approved" ? "teacher" : "student";
                    await axiosSecure.patch(`/users/role/${email}`, { role: newRole });

                    Swal.fire(
                        status === "approved" ? "Approved!" : "Rejected!",
                        `Teacher has been ${status} and user role set to ${newRole}.`,
                        status === "approved" ? "success" : "info"
                    );
                    refetch();
                }
            }
        } catch (error) {
            console.error("Update error:", error);
            Swal.fire("Error", "Something went wrong.", "error");
        }
    };

    if (isLoading) return <Loading />;

    return (
        <div className="overflow-x-auto p-4">
            <h2 className="text-2xl font-bold mb-6 text-center">Pending & Rejected Teacher Requests</h2>

            {pendingTeachers.length === 0 ? (
                <p className="text-center mt-6 text-lg font-semibold text-gray-500">
                    No pending or rejected teacher requests at the moment.
                </p>
            ) : (
                <>
                    <table className="table w-full bg-base-200 rounded-xl">
                        <thead>
                            <tr className="text-center">
                                <th>Name</th>
                                <th>Image</th>
                                <th>Experience</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pendingTeachers.map(teacher => (
                                <tr key={teacher._id} className="text-center hover:bg-base-300 transition">
                                    <td>{teacher.name}</td>
                                    <td>
                                        <img
                                            src={teacher.photo}
                                            alt={teacher.name}
                                            referrerPolicy='no-referrer'
                                            className="w-12 h-12 rounded-full mx-auto object-cover"
                                        />
                                    </td>
                                    <td>{teacher.experience}</td>
                                    <td>{teacher.title}</td>
                                    <td>{teacher.category}</td>
                                    <td>
                                        <span className={`badge px-4 py-2 rounded-full capitalize ${
                                            teacher.status === 'approved' ? 'bg-green-500 text-white'
                                            : teacher.status === 'rejected' ? 'bg-red-500 text-white'
                                            : 'bg-yellow-500 text-white'
                                        }`}>
                                            {teacher.status}
                                        </span>
                                    </td>
                                    <td className="flex justify-center gap-2">
                                        <button
                                            onClick={() => updateStatus(teacher._id, teacher.email, "approved")}
                                            disabled={teacher.status === 'rejected'}
                                            className={`btn btn-sm flex-1 text-white 
                                                ${teacher.status === 'rejected' 
                                                    ? 'btn-disabled opacity-50 cursor-not-allowed' 
                                                    : 'bg-[#07A698] hover:bg-[#068a82]'
                                                }`}
                                        >
                                            Approve <FaCheck />
                                        </button>
                                        <button
                                            onClick={() => updateStatus(teacher._id, teacher.email, "rejected")}
                                            disabled={teacher.status === 'rejected'}
                                            className={`btn btn-sm flex-1 text-white 
                                                ${teacher.status === 'rejected' 
                                                    ? 'btn-disabled opacity-50 cursor-not-allowed' 
                                                    : 'btn-error'
                                                }`}
                                        >
                                            Reject <FaTimes />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="flex justify-center mt-6 space-x-2">
                        {[...Array(totalPages).keys()].map(num => (
                            <button
                                key={num}
                                onClick={() => setPage(num + 1)}
                                className={`btn btn-sm ${page === num + 1 ? "btn-primary" : "btn-outline"}`}
                            >
                                {num + 1}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default PendingTeachers;
