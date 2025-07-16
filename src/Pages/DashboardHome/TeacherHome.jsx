import React from 'react';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';

const TeacherHome = () => {
     useEffect(() => {
            document.title = "Teacher Dashboard";
        }, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data, isLoading } = useQuery({
        queryKey: ['teacherDashboard', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/teacher/dashboard?email=${user.email}`);
            return res.data;
        }
    });

    if (isLoading) return <div className="text-center py-20 text-xl">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
            {/* Welcome Section */}
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-2 text-[#07A698]">
                    Welcome back, {user.displayName}!
                </h1>
                <p className="text-gray-600 text-lg max-w-xl mx-auto">
                    Here’s a quick snapshot of your impact on SkillNova. Thank you for teaching and inspiring students!
                </p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border shadow-md rounded-xl p-6 text-center"
                >
                    <h2 className="text-lg font-semibold mb-2 text-gray-700">Total Classes Added</h2>
                    <p className="text-3xl font-bold text-[#07A698]">
                        <CountUp end={data.totalClassesAdded} duration={2} />
                    </p>
                </motion.div>

                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border shadow-md rounded-xl p-6 text-center"
                >
                    <h2 className="text-lg font-semibold mb-2 text-gray-700">Assignments Given</h2>
                    <p className="text-3xl font-bold text-[#07A698]">
                        <CountUp end={data.totalAssignmentsGiven} duration={2} />
                    </p>
                </motion.div>

                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border shadow-md rounded-xl p-6 text-center"
                >
                    <h2 className="text-lg font-semibold mb-2 text-gray-700">Total Enrollments</h2>
                    <p className="text-3xl font-bold text-[#07A698]">
                        <CountUp end={data.totalEnrollments} duration={2} />
                    </p>
                </motion.div>

                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="bg-white border shadow-md rounded-xl p-6 text-center"
                >
                    <h2 className="text-lg font-semibold mb-2 text-gray-700">Total Earned ($)</h2>
                    <p className="text-3xl font-bold text-[#07A698]">
                        <CountUp end={data.totalAmountEarned} duration={2} />
                    </p>
                </motion.div>
            </div>

            {/* Appreciation Section */}
            <div className="bg-[#07A698] text-white rounded-3xl p-8 text-center shadow-xl">
                <h3 className="text-2xl font-bold mb-3">Keep Inspiring 🌟</h3>
                <p className="max-w-2xl mx-auto text-lg">
                    Your knowledge is shaping future innovators. 
                    We're excited to see what amazing courses you’ll bring next!
                </p>
            </div>
        </div>
    );
};

export default TeacherHome;