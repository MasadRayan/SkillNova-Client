import React from 'react';
import useAuth from '../Hooks/useAuth';
import useUserRole from '../Hooks/useUserRole';
import Loading from '../Components/Loading/Loading';
import { Navigate } from 'react-router';

const TeacherRoute = ({ children }) => {

    const { user, loading } = useAuth();
    const { role, roleLoading } = useUserRole()

    if (loading || roleLoading) {
        return <Loading></Loading>
    }

    if (!user || role !== 'teacher') {
        return <Navigate to={'/forbidden'}></Navigate>
    }

    return children;
};

export default TeacherRoute;