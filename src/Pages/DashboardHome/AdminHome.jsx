import React, { useEffect } from 'react';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminHome = () => {
     useEffect(() => {
            document.title = "Admin Dashboard";
        }, []);
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data, isLoading } = useQuery({
        queryKey: ['adminDashboard'],
        queryFn: async () => {
            const res = await axiosSecure.get('/admin/dashboard');
            return res.data;
        }
    });

    if (isLoading) return <div className="text-center py-20 text-xl">Loading dashboard...</div>;

    // Prepare data for Pie Chart
    const pieData = [
        { name: 'Users', value: data.totalUsers },
        { name: 'Classes', value: data.totalClasses },
        { name: 'Assignments', value: data.totalAssignments },
        { name: 'Submissions', value: data.totalSubmittedAssignments },
        { name: 'Enrollments', value: data.totalEnrollments },
    ];
    const COLORS = ['#07A698', '#FBBF24', '#60A5FA', '#8B5CF6', '#EC4899'];

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
            {/* Welcome */}
            <div className="text-center">
                <h1 className="text-4xl font-bold mb-2 text-[#07A698]">
                    Welcome back, Admin {user?.displayName || ''}
                </h1>
                <p className="text-gray-600 text-lg max-w-xl mx-auto">
                    Here’s an overview of your entire platform activity. Keep everything on track!
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <StatCard label="Total Users" value={data.totalUsers} />
                <StatCard label="Total Classes" value={data.totalClasses} />
                <StatCard label="Total Assignments" value={data.totalAssignments} />
                <StatCard label="Assignments Submitted" value={data.totalSubmittedAssignments} />
                <StatCard label="Total Enrollments" value={data.totalEnrollments} />
                <StatCard label="Total Earned ($)" value={data.totalAmountEarned} />
            </div>

            {/* Pie Chart */}
            <div className="bg-white border rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold mb-6 text-center text-[#07A698]">Platform Overview</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={pieData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#07A698"
                            label
                        >
                            {pieData.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AdminHome;

// Helper component
const StatCard = ({ label, value }) => (
    <motion.div 
        whileHover={{ scale: 1.05 }}
        className="bg-white border shadow-md rounded-xl p-6 text-center"
    >
        <h2 className="text-lg font-semibold mb-2 text-gray-700">{label}</h2>
        <p className="text-3xl font-bold text-[#07A698]">
            <CountUp isCounting end={value} duration={2} />
        </p>
    </motion.div>
);
