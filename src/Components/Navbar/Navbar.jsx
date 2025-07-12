import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { FiMenu, FiX } from 'react-icons/fi';
import useAuth from '../../Hooks/useAuth'
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import Logo from '../Logo/Logo';

const Navbar = () => {
    const { user, logOut, setUser } = useAuth();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);
    const toggleProfile = () => setIsProfileOpen(!isProfileOpen);

    const handleLogOut = async () => {
        try {
            await logOut();
            setUser(null); 
            setIsProfileOpen(false);
            window.location.reload();
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };


    const links = (
        <>
            <NavLink className='hover:bg-[#07A698] px-3 py-2 hover:rounded-lg block hover:text-white' to={'/'}>Home</NavLink>
            <NavLink className='hover:bg-[#07A698] px-3 py-2 hover:rounded-lg block hover:text-white' to={'/allClasses'}>All Classes</NavLink>
            <NavLink className='hover:bg-[#07A698] px-3 py-2 hover:rounded-lg block hover:text-white' to={'/teachON'}>Teach on SkillNova</NavLink>
        </>
    );

    return (
        <div className="navbar mb-8 px-4 relative">
            <div className="flex-1 flex items-center gap-2">
                <button className="lg:hidden text-2xl" onClick={toggleDrawer}>
                    {isDrawerOpen ? <FiX /> : <FiMenu />}
                </button>
                <div className="hidden lg:block">
                    <Logo />
                </div>
            </div>

            <div className="hidden lg:flex flex-1 justify-center">
                <ul className="menu menu-horizontal px-1 font-medium">
                    {links}
                </ul>
            </div>

            <div className="flex items-center gap-3 relative">
                <ThemeToggle />
                {user ? (
                    <>
                        <img
                            onClick={toggleProfile}
                            className="w-10 h-10 object-cover rounded-full cursor-pointer border-2 border-[#07A698]"
                            src={user.photoURL}
                            alt={user.displayName}
                            referrerPolicy="no-referrer"
                        />

                        {/* Profile dropdown */}
                        {isProfileOpen && (
                            <div className="absolute top-14 right-0 w-56 bg-base-100 shadow-lg rounded-xl p-4 z-50 flex flex-col gap-3">
                                <div className="text-center">
                                    <p className="font-semibold text-lg">{user.displayName}</p>
                                </div>
                                <Link
                                    to="/dashboard"
                                    onClick={() => setIsProfileOpen(false)}
                                    className="btn btn-sm text-white bg-[#07A698] w-full"
                                >
                                    Dashboard
                                </Link>
                            </div>
                        )}

                        {/* Logout button outside dropdown */}
                        <button onClick={handleLogOut} className="btn bg-[#07A698] text-white">
                            Log Out
                        </button>
                    </>
                ) : (
                    <div className="hidden md:flex gap-2">
                        <Link to="/login" className="btn bg-[#07A698] text-white">Login</Link>
                        <Link to="/register" className="btn btn-outline btn-success">Register</Link>
                    </div>
                )}

                {!user && (
                    <div className="flex md:hidden">
                        <Link to="/login" className="btn bg-[#07A698]">Login</Link>
                    </div>
                )}
            </div>

            {/* Sidebar / Drawer */}
            <div
                className={`fixed top-16 left-0 w-3/4 h-screen bg-base-300 z-50 shadow-lg px-6 py-4 flex flex-col gap-4 transform transition-transform duration-300 ease-in-out ${isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:hidden`}
            >
                <div className="mb-6 block lg:hidden">
                    <Logo />
                </div>
                {links}
            </div>
        </div>
    );
};

export default Navbar;
