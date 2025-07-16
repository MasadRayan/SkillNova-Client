import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';

const ClassDetailsForTeacher = () => {
     useEffect(() => {
        document.title = "Class Details";
    }, []);
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const [showModal, setShowModal] = useState(false);
    const [page, setPage] = useState(0);
    const navigate = useNavigate();

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Get class data
    const { data: classData = {}, isLoading: loadingClass } = useQuery({
        queryKey: ['class', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/my-class/${id}`);
            return res.data;
        }
    });

    // Get paginated assignments
    const { data: assignmentsData = {}, isLoading: loadingAssignments } = useQuery({
        queryKey: ['assignments', id, page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/assignments/${id}?page=${page}`);
            return res.data;
        }
    });

    // Create assignment
    const mutation = useMutation({
        mutationFn: async (data) => {
            const payload = {
                classId: id,
                ...data
            };
            const res = await axiosSecure.post('/assignments', payload);
            return res.data;
        },
        onSuccess: () => {
            Swal.fire({
                title: 'Created!',
                text: 'New assignment has been added.',
                icon: 'success',
                timer: 1500,
                timerProgressBar: true,
                showConfirmButton: false
            });
            reset();
            setShowModal(false);
            queryClient.invalidateQueries(['class', id]);
            queryClient.invalidateQueries(['assignments', id]);
        },
        onError: () => {
            Swal.fire('Error', 'Something went wrong.', 'error');
        }
    });

    const onSubmit = (data) => {
        mutation.mutate(data);
    };

    if (loadingClass || loadingAssignments) return <Loading />;

    const assignments = assignmentsData.data || [];
    const totalPages = Math.ceil((assignmentsData.total || 0) / (assignmentsData.limit || 10));
    const today = new Date().toISOString().split("T")[0];

    const handleSubmittedAssignment = (id) => {
        navigate(`/dashboard/submittedAssignmentTeacher/${id}`)
    }

    return (
        <div className="p-6 container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div className="card bg-base-200 shadow-lg p-6 text-center" whileHover={{ scale: 1.05 }}>
                    <h3 className="text-xl font-semibold mb-2">Total Enrollment</h3>
                    <p className="text-4xl font-bold text-[#07A698]">{classData.totalEnrollment}</p>
                </motion.div>

                <motion.div className="card bg-base-200 shadow-lg p-6 text-center" whileHover={{ scale: 1.05 }}>
                    <h3 className="text-xl font-semibold mb-2">Total Assignments</h3>
                    <p className="text-4xl font-bold text-[#07A698]">{classData.totalAssignments || 0}</p>
                </motion.div>

                <motion.div className="card bg-base-200 shadow-lg p-6 text-center" whileHover={{ scale: 1.05 }}>
                    <h3 className="text-xl font-semibold mb-2">Total Submissions</h3>
                    <p className="text-4xl font-bold text-[#07A698]">{classData.totalSubmissions}</p>
                </motion.div>
            </div>

            <div className="flex justify-center mb-10">
                <button
                    onClick={() => setShowModal(true)}
                    className="btn bg-[#07A698] hover:bg-[#068a82] text-white"
                >
                    Create Assignment
                </button>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-base-200 p-6 rounded-lg w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Create Assignment</h2>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div>
                                <label className="label font-semibold">Title</label>
                                <input
                                    type="text"
                                    {...register('title', { required: 'Title is required' })}
                                    className="input input-bordered w-full"
                                />
                                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                            </div>

                            <div>
                                <label className="label font-semibold">Deadline</label>
                                <input
                                    type="date"
                                    min={today}
                                    {...register('deadline', { required: 'Deadline is required' })}
                                    className="input input-bordered w-full"
                                />
                                {errors.deadline && <p className="text-red-500 text-sm mt-1">{errors.deadline.message}</p>}
                            </div>

                            <div>
                                <label className="label font-semibold">Description</label>
                                <textarea
                                    {...register('description', { required: 'Description is required' })}
                                    className="textarea textarea-bordered w-full"
                                ></textarea>
                                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                            </div>

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => { setShowModal(false); reset(); }}
                                    className="btn btn-outline"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn bg-[#07A698] hover:bg-[#068a82] text-white"
                                >
                                    Add Assignment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="mt-12">
                <div className='text-center mb-6'>
                    <h2 className='text-3xl font-bold'>
                        All The <span className='text-[#07A698]'>Assignments</span>
                    </h2>
                    
                </div>

                {assignments.length === 0 ? (
                    <p className="text-center text-lg text-gray-600">No assignments yet for this class.</p>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="table w-full bg-base-200 rounded-xl">
                                <thead>
                                    <tr className="text-center">
                                        <th>Title</th>
                                        <th>Deadline</th>
                                        <th>Created At</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {assignments.map(assignment => (
                                        <tr key={assignment._id} className="text-center hover:bg-base-300 transition">
                                            <td>{assignment.title}</td>
                                            <td>{assignment.deadline}</td>
                                            <td>{new Date(assignment.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <button
                                                    onClick={() => handleSubmittedAssignment(assignment._id)}
                                                    className="btn btn-xs bg-[#07A698] hover:bg-[#068a82] text-white"
                                                >
                                                    Submission of Students
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalPages >= 1 && (
                            <div className="flex justify-center mt-6 gap-2">
                                {Array.from({ length: totalPages }, (_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setPage(i)}
                                        className={`btn btn-xs ${page === i ? 'bg-[#07A698] text-white' : ''}`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ClassDetailsForTeacher;
