import React, { useState } from 'react';
import { useParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';

import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';

const SubmittedAssTeacher = () => {
    const { id } = useParams(); // assignmentId
    const axiosSecure = useAxiosSecure();
    const [page, setPage] = useState(0);
    const [selectedSubmission, setSelectedSubmission] = useState(null);

    const { data: submissionsData = {}, isLoading } = useQuery({
        queryKey: ['submittedAssignments', id, page],
        queryFn: async () => {
            const res = await axiosSecure.get(`/submittedAssignments/${id}?page=${page}`);
            return res.data;
        }
    });

    const submissions = submissionsData.data || [];
    const totalPages = Math.ceil((submissionsData.total || 0) / (submissionsData.limit || 10));

    if (isLoading) return <Loading />;

    return (
        <div className="p-6 container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">
                Submitted <span className="text-[#07A698]">Assignments</span>
            </h2>

            {submissions.length === 0 ? (
                <p className="text-center text-gray-600">No submissions yet for this assignment.</p>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="table w-full bg-base-200 rounded-xl">
                            <thead>
                                <tr className="text-center">
                                    <th>Student</th>
                                    <th>Email</th>
                                    <th>Submitted At</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {submissions.map((submission) => (
                                    <tr key={submission._id} className="text-center hover:bg-base-300 transition">
                                        <td className="flex items-center gap-3 justify-center">
                                            <img
                                                src={submission.submittedByImage}
                                                alt={submission.submittedBy}
                                                className="w-10 h-10 rounded-full object-cover"
                                            />
                                            <span>{submission.submittedBy}</span>
                                        </td>
                                        <td>{submission.submittedByEmail}</td>
                                        <td>{new Date(submission.createdAt).toLocaleString()}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm bg-[#07A698] hover:bg-[#068a82] text-white"
                                                onClick={() => setSelectedSubmission(submission)}
                                            >
                                                View Submission
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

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

            {/* Modal */}
            {selectedSubmission && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-base-200 p-6 rounded-lg max-w-md w-full">
                        <h3 className="text-xl font-bold mb-4">
                            Submission by {selectedSubmission.submittedBy}
                        </h3>
                        <p className="mb-4 text-sm text-gray-500">
                            Email: {selectedSubmission.submittedByEmail}
                        </p>
                        <div className="bg-base-300 p-4 rounded text-sm">
                            {selectedSubmission.submissionText}
                        </div>
                        <div className="flex justify-end mt-6">
                            <button
                                className="btn btn-outline"
                                onClick={() => setSelectedSubmission(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SubmittedAssTeacher;
