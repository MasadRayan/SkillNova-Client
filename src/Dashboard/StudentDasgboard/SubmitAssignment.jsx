import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import useAuth from '../../Hooks/useAuth';
import StarRatings from 'react-star-ratings';

const SubmitAssignment = () => {
     useEffect(() => {
            document.title = "Assignments Page";
        }, []);
    const { id } = useParams(); // classId
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { user } = useAuth();
    const [submissions, setSubmissions] = useState({});
    const [page, setPage] = useState(0);
    const [showModal, setShowModal] = useState(false);

    // Form for TER modal
    const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm();
    const watchedRating = watch("rating", 0);

    // Fetch assignments paginated
    const { data: assignmentsData = {}, isLoading } = useQuery({
        queryKey: ['assignments', id, page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/assignments/${id}?page=${page}`);
            return res.data;
        }
    });

    const assignments = assignmentsData.data || [];
    const totalPages = Math.ceil((assignmentsData.total || 0) / (assignmentsData.limit || 10));
    const today = new Date();

    // Mutation to submit assignments
    const submissionMutation = useMutation({
        mutationFn: async ({ assignmentId, submissionText }) => {
            return await axiosSecure.post('/submitted-assignments', {
                classId: id,
                assignmentId,
                submissionText,
                submittedBy: user.displayName,
                submittedByEmail: user.email,
                submittedByImage: user.photoURL
            });
        },
        onSuccess: () => {
            Swal.fire('Submitted!', 'Your assignment has been submitted.', 'success');
            setSubmissions({});
            queryClient.invalidateQueries(['assignments', id, page]);
        },
        onError: () => {
            Swal.fire('Error', 'Submission failed.', 'error');
        }
    });

    // Mutation to submit review
    const reviewMutation = useMutation({
        mutationFn: async (data) => {
            return await axiosSecure.post('/reviews', {
                ...data,
                classId: id,
                reviewerName: user.displayName,
                reviewerEmail: user.email,
                reviewerImage: user.photoURL,
            });
        },
        onSuccess: () => {
            Swal.fire('Thank you!', 'Your review has been submitted.', 'success');
            reset();
            setShowModal(false);
        },
        onError: () => {
            Swal.fire('Error', 'Review submission failed.', 'error');
        }
    });

    const handleInputChange = (assignmentId, value) => {
        setSubmissions(prev => ({ ...prev, [assignmentId]: value }));
    };

    const handleSubmitAssignment = (assignmentId) => {
        const submissionText = submissions[assignmentId];
        if (!submissionText) {
            Swal.fire('Error', 'Please enter your submission.', 'warning');
            return;
        }
        submissionMutation.mutate({ assignmentId, submissionText });
    };

    const onSubmitReview = (data) => {
        reviewMutation.mutate(data);
    };

    if (isLoading) return <Loading />;

    return (
        <div className="p-6 container mx-auto">
            {/* TER modal trigger */}
            <div className='flex items-center gap-2 mb-6'>
                <p className='text-xl font-semibold'>Teaching Evaluation Report:</p>
                <button
                    className='btn bg-[#07A698] text-white rounded-3xl'
                    onClick={() => setShowModal(true)}
                >
                    TER
                </button>
            </div>

            {/* Assignments table */}
            <h2 className="text-3xl font-bold text-center mb-8">
                Submit Your <span className="text-[#07A698]">Assignments</span>
            </h2>

            {assignments.length === 0 ? (
                <p className="text-center text-gray-600">No assignments found for this class.</p>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="table w-full bg-base-200 rounded-xl">
                            <thead>
                                <tr className="text-center">
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Deadline</th>
                                    <th>Submission</th>
                                </tr>
                            </thead>
                            <tbody>
                                {assignments.map((assignment) => {
                                    const deadlineDate = new Date(assignment.deadline);
                                    const isDeadlineOver = today > deadlineDate;

                                    return (
                                        <tr key={assignment._id} className="text-center hover:bg-base-300 transition">
                                            <td>{assignment.title}</td>
                                            <td>
                                                <div className="relative group max-w-xs cursor-help">
                                                    <span className="truncate block">
                                                        {assignment.description.slice(0, 30)}...
                                                    </span>
                                                    <div className="absolute left-1/2 top-full mt-2 w-max -translate-x-1/2 
                                                        bg-gray-800 text-white text-xs rounded py-1 px-2 
                                                        opacity-0 group-hover:opacity-100 transition 
                                                        pointer-events-none z-50">
                                                        {assignment.description}
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                {isDeadlineOver ? (
                                                    <span className="text-red-500 font-semibold">
                                                        Deadline is over
                                                    </span>
                                                ) : assignment.deadline}
                                            </td>
                                            <td>
                                                <div className="flex items-center gap-2">
                                                    <textarea
                                                        className="textarea textarea-bordered textarea-xs w-full"
                                                        placeholder="Enter Answers"
                                                        value={submissions[assignment._id] || ''}
                                                        onChange={(e) => handleInputChange(assignment._id, e.target.value)}
                                                        disabled={isDeadlineOver}
                                                    />

                                                    <button
                                                        className="btn btn-sm bg-[#07A698] hover:bg-[#068a82] text-white"
                                                        onClick={() => handleSubmitAssignment(assignment._id)}
                                                        disabled={isDeadlineOver || submissionMutation.isLoading}
                                                    >
                                                        Submit
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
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

            {/* TER Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-base-100 p-6 rounded-xl w-full max-w-md relative">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-3 right-3 text-lg font-bold"
                        >
                            ✕
                        </button>
                        <h3 className="text-xl font-bold mb-4 text-center">Submit Teaching Evaluation</h3>
                        <form onSubmit={handleSubmit(onSubmitReview)} className="space-y-4">
                            <div>
                                <label className="block mb-1 font-medium">Rating</label>
                                <StarRatings
                                    rating={watchedRating}
                                    starRatedColor="#07A698"
                                    changeRating={(newRating) => setValue("rating", newRating)}
                                    numberOfStars={5}
                                    starDimension="30px"
                                    starSpacing="5px"
                                />
                                {errors.rating && <p className="text-red-500 text-sm">{errors.rating.message}</p>}
                                <input
                                    type="hidden"
                                    {...register("rating", { required: "Rating is required", min: 1 })}
                                />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium">Description</label>
                                <textarea
                                    rows="3"
                                    {...register("description", { required: "Description is required" })}
                                    className="textarea textarea-bordered w-full"
                                ></textarea>
                                {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
                            </div>
                            <button
                                type="submit"
                                className="btn w-full bg-[#07A698] hover:bg-[#068a82] text-white"
                                disabled={reviewMutation.isLoading}
                            >
                                Submit Review
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubmitAssignment;
