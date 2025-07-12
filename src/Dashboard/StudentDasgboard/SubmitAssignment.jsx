import React, { useState } from 'react';
import { useParams } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import useAuth from '../../Hooks/useAuth';

const SubmitAssignment = () => {
    const { id } = useParams(); // classId
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const [submissions, setSubmissions] = useState({});
    const [page, setPage] = useState(0);
    const {user} = useAuth()

    // Fetch paginated assignments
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

    // Handle input change
    const handleInputChange = (assignmentId, value) => {
        setSubmissions(prev => ({ ...prev, [assignmentId]: value }));
    };

    // Mutation for submitting assignment
    const submissionMutation = useMutation({
        mutationFn: async ({ assignmentId, submissionText }) => {
            return await axiosSecure.post('/submitted-assignments', {
                classId: id,
                assignmentId,
                submissionText,
                submittedBy:user.displayName,
                submittedByEmail: user.email,
                submittedByImage: user.photoURL
            });
        },
        onSuccess: () => {
            Swal.fire('Submitted!', 'Your assignment has been submitted.', 'success');
            // clear inputs
            setSubmissions({});
            queryClient.invalidateQueries(['assignments', id, page]);
        },
        onError: () => {
            Swal.fire('Error', 'Submission failed.', 'error');
        }
    });

    // Submit handler
    const handleSubmit = (assignmentId) => {
        const submissionText = submissions[assignmentId];
        if (!submissionText) {
            Swal.fire('Error', 'Please enter your submission.', 'warning');
            return;
        }
        submissionMutation.mutate({ assignmentId, submissionText });
    };

    if (isLoading) return <Loading />;

    return (
        <div className="p-6 container mx-auto">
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
                                                ) : (
                                                    assignment.deadline
                                                )}
                                            </td>

                                            <td>
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="text"
                                                        className="input input-bordered input-sm w-full"
                                                        placeholder="Enter submission"
                                                        value={submissions[assignment._id] || ''}
                                                        onChange={(e) =>
                                                            handleInputChange(assignment._id, e.target.value)
                                                        }
                                                        disabled={isDeadlineOver}
                                                    />
                                                    <button
                                                        className="btn btn-sm bg-[#07A698] hover:bg-[#068a82] text-white"
                                                        onClick={() => handleSubmit(assignment._id)}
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
        </div>
    );
};

export default SubmitAssignment;
