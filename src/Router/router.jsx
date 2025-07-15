import { path } from "framer-motion/client";
import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import AllClasses from "../Pages/AllClasses/AllClasses";
import PrivateRoute from "../Routes/PrivateRoute";
import BeATeacher from "../Pages/BeATeacher/BeATeacher";
import DashboardLayout from "../Layouts/DashboardLayout";
import DashboardHome from "../Pages/DashboardHome/DashboardHome";
import Forbidden from "../Components/Forbidden/Forbidden";
import AdminRoute from "../Routes/AdminRoute";
import PendingTeachers from "../Dashboard/AdminDashboard/PendingTeachers";
import AllUsers from "../Dashboard/AdminDashboard/AllUsers";
import TeacherRoute from "../Routes/TeacherRoute";
import AddClasses from "../Dashboard/TeachersDashboard/AddClasses";
import Profile from "../Dashboard/Profile";
import MyClasses from "../Dashboard/TeachersDashboard/MyClasses";
import PageDetailsPrivate from "../Components/PageDetailsPrivate/PageDetailsPrivate";
import Loading from "../Components/Loading/Loading";
import ClassUpdate from "../Components/ClassUpdate/ClassUpdate";
import AllAdminClass from "../Dashboard/AdminDashboard/AllAdminClass";
import StudentRoute from "../Routes/StudentRoute";
import Payment from "../Dashboard/StudentDasgboard/Payment";
import EnrolledClasses from "../Dashboard/StudentDasgboard/EnrolleClasses";
import ClassDetailsForTeacher from "../Dashboard/TeachersDashboard/ClassDetailsForTeacher";
import SubmitAssignment from "../Dashboard/StudentDasgboard/SubmitAssignment";
import SubmittedAssTeacher from "../Dashboard/TeachersDashboard/SubmittedAssTeacher";
import PaymentHistory from "../Dashboard/StudentDasgboard/PaymentHistory";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: 'login',
                Component: Login,
            },
            {
                path: 'register',
                Component: Register
            },
            {
                path: 'allClasses',
                Component: AllClasses
            },
            {
                path: 'teachON',
                element: <PrivateRoute>
                    <BeATeacher></BeATeacher>
                </PrivateRoute>
            },
            {
                path: 'forbidden',
                Component: Forbidden
            },
            {
                path: 'my-class/:id',
                element: <PrivateRoute>
                    <PageDetailsPrivate></PageDetailsPrivate>
                </PrivateRoute>

            },
        ]
    },
    {
        path: '/dashboard',
        element: <PrivateRoute>
            <DashboardLayout></DashboardLayout>
        </PrivateRoute>,
        children: [
            {
                index: true,
                Component: DashboardHome
            },
            {
                path: 'profile',
                Component: Profile,
            },
            // Admin Route
            {
                path: 'teacherRequests',
                element: <AdminRoute>
                    <PendingTeachers></PendingTeachers>
                </AdminRoute>
            },
            {
                path: 'users',
                element: <AdminRoute>
                    <AllUsers></AllUsers>
                </AdminRoute>
            },
            {
                path: 'allClasses',
                element: <AdminRoute>
                    <AllAdminClass></AllAdminClass>
                </AdminRoute>
            },

            // teacher route
            {
                path: 'addClass',
                element: <TeacherRoute>
                    <AddClasses></AddClasses>
                </TeacherRoute>
            },
            {
                path: 'myClasses',
                element: <TeacherRoute>
                    <MyClasses></MyClasses>
                </TeacherRoute>
            },
            {
                path: 'updateClass/:id',
                element: <TeacherRoute>
                    <ClassUpdate></ClassUpdate>
                </TeacherRoute>
            },
            {
                path: 'ClassDetailsForTeacher/:id',
                element: <PrivateRoute>
                    <ClassDetailsForTeacher></ClassDetailsForTeacher>
                </PrivateRoute>
            },
            {
                path: 'submittedAssignmentTeacher/:id',
                element: 
                    <SubmittedAssTeacher></SubmittedAssTeacher>
                
            },



            // student route
            {
                path: 'payment/:id',
                element: <PrivateRoute>
                    <Payment></Payment>
                </PrivateRoute>
            },
            {
                path: 'enrolledClasses',
                element: <StudentRoute>
                    <EnrolledClasses></EnrolledClasses>
                </StudentRoute>
            },
            {
                path: 'myEnrolledClass/:id',
                element: <StudentRoute>
                    <SubmitAssignment></SubmitAssignment>
                </StudentRoute>

            },
            {
                path: 'paymentHistory',
                element: <StudentRoute>
                    <PaymentHistory></PaymentHistory>
                </StudentRoute>
            }
        ]
    }
])