import React from 'react';
import useUserRole from '../../Hooks/useUserRole';
import Loading from '../../Components/Loading/Loading';
import StudentHome from './StudentHome';
import AdminHome from './AdminHome';
import TeacherHome from './TeacherHome';

const DashboardHome = () => {

    const {role, roleLoading} = useUserRole();

    if (roleLoading) {
        return <Loading></Loading>;
    }

    if (role == 'student') {
        return <StudentHome></StudentHome>
    }
    if (role == 'admin') {
        return <AdminHome></AdminHome>
    }
    if (role == 'teacher') {
        return <TeacherHome></TeacherHome>
    }


    return (
        <div>
            
        </div>
    );
};

export default DashboardHome;