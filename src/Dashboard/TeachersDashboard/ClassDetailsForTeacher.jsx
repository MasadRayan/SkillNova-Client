import React, { useState } from 'react';
import { useParams } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';

const ClassDetailsForTeacher = () => {
    const { id } = useParams();
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const [showModal, setShowModal] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Get class data
    const { data: classData, isLoading: loadingClass } = useQuery({
        queryKey: ['class', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/my-class/${id}`);
            return res.data;
        }
    });

    // Get assignments count
    const { data: assignments = [], isLoading: loadingAssignments } = useQuery({
        queryKey: ['assignments', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/assignments?classId=${id}`);
            return res.data;
        }
    });

    // Get submissions count
    const { data: totalSubmissions = 0, isLoading: loadingSubmissions } = useQuery({
        queryKey: ['submissionsCount', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/submissions/count?classId=${id}`);
            return res.data.count;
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
                timer: 2000,
                timerProgressBar: true,
                showConfirmButton: false
            });
            reset();
            setShowModal(false);
            queryClient.invalidateQueries(['assignments', id]);
        },
        onError: () => {
            Swal.fire('Error', 'Something went wrong.', 'error');
        }
    });

    const onSubmit = (data) => {
        mutation.mutate(data);
    };

    if (loadingClass || loadingAssignments || loadingSubmissions) return <Loading />;

    return (
        <div className="p-6 container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                    className="card bg-base-200 shadow-lg p-6 text-center"
                    whileHover={{ scale: 1.05 }}
                >
                    <h3 className="text-xl font-semibold mb-2">Total Enrollment</h3>
                    <p className="text-4xl font-bold text-[#07A698]">{classData.totalEnrollment}</p>
                </motion.div>

                <motion.div
                    className="card bg-base-200 shadow-lg p-6 text-center"
                    whileHover={{ scale: 1.05 }}
                >
                    <h3 className="text-xl font-semibold mb-2">Total Assignments</h3>
                    <p className="text-4xl font-bold text-[#07A698]">{assignments.length}</p>
                </motion.div>

                <motion.div
                    className="card bg-base-200 shadow-lg p-6 text-center"
                    whileHover={{ scale: 1.05 }}
                >
                    <h3 className="text-xl font-semibold mb-2">Total Submissions</h3>
                    <p className="text-4xl font-bold text-[#07A698]">{totalSubmissions}</p>
                </motion.div>
            </div>

            <div className="flex justify-center">
                <button
                    onClick={() => setShowModal(true)}
                    className="btn bg-[#07A698] hover:bg-[#068a82] text-white"
                >
                    Create Assignment
                </button>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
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
        </div>
    );
};

export default ClassDetailsForTeacher;
