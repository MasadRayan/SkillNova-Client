import React, { useEffect } from 'react';
import useAuth from '../Hooks/useAuth';
import useUserRole from '../Hooks/useUserRole';
import Loading from '../Components/Loading/Loading';
import { motion } from 'framer-motion';
import { FiMail, FiUser, FiShield, FiCheckCircle, FiBook } from 'react-icons/fi';
import { FaClock } from 'react-icons/fa';

const Profile = () => {
    useEffect(() => {
        document.title = "My profile";
    }, []);
    const { user, loading } = useAuth();
    const { role, roleLoading } = useUserRole();

    if (loading || roleLoading) {
        return <Loading />;
    }

    return (
        <motion.div
            className="flex flex-col items-center justify-center min-h-[80vh] px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#07A698] mb-6 shadow-lg">
                <img
                    src={user.photoURL}
                    alt={user.displayName}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="bg-base-200 shadow-xl rounded-xl p-8 w-full max-w-md text-center space-y-4">
                <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
                    <FiUser /> {user.displayName}
                </h2>
                <p className="text-lg flex items-center justify-center gap-2">
                    {role === 'admin' && <FiShield className="text-[#07A698]" />}
                    {role === 'teacher' && <FiUser className="text-[#07A698]" />}
                    {role === 'student' && <FiBook className="text-[#07A698]" />}
                    {role === 'pending' && <FaClock className="text-[#07A698]" />}
                    <span className="capitalize">{role}</span>
                </p>

                <p className="text-lg flex items-center justify-center gap-2">
                    <FiMail /> {user.email}
                </p>
            </div>
        </motion.div>
    );
};

export default Profile;
