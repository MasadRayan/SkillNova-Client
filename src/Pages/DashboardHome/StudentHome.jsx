import React, { useEffect } from 'react';
import { FaBookOpen, FaClipboardCheck } from 'react-icons/fa';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import Loading from '../../Components/Loading/Loading';

const StudentHome = () => {
    useEffect(() => {
        document.title = "Student Dasboard";
    }, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    // Fetch dashboard data
    const { data: dashboardData, isLoading } = useQuery({
        queryKey: ['studentDashboard', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/student/dashboard?email=${user.email}`);
            return res.data;
        },
        enabled: !!user?.email // only run if user is logged in
    });

    if (isLoading) return <Loading />;

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800">
                    Welcome back, {user?.displayName || "Student"}!
                </h2>
                <p className="text-gray-600 mt-2">
                    Here's a quick overview of your learning journey 🚀
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
                    <FaBookOpen className="text-4xl text-primary mr-4" />
                    <div>
                        <h3 className="text-xl font-semibold">{dashboardData?.totalClassesEnrolled}</h3>
                        <p className="text-gray-600">Total Classes Enrolled</p>
                    </div>
                </div>

                <div className="flex items-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
                    <FaClipboardCheck className="text-4xl text-green-600 mr-4" />
                    <div>
                        <h3 className="text-xl font-semibold">{dashboardData?.totalAssignmentsSubmitted}</h3>
                        <p className="text-gray-600">Assignments Submitted</p>
                    </div>
                </div>
            </div>

            <div className="text-center mt-8">
                <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                    Keep up the great work! Stay consistent, keep submitting assignments,
                    and explore new classes to grow your skills. 💪
                </p>
            </div>
        </div>
    );
};

export default StudentHome;
