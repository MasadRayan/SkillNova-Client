import React from 'react';
import { FaFacebookF, FaTwitter, FaDribbble, FaInstagram, FaGithub } from 'react-icons/fa';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router';
import Logo from '../Logo/Logo';

const Footer = () => {
    return (
        <footer className=" text-base-content pt-10">
            <div className=" mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* Logo & Description */}
                <div>
                    <div className="flex items-center text-2xl font-bold mb-4">
                        <Logo></Logo>
                    </div>
                    <p className="mb-4 italic">
                        We bring you practical, future-ready education designed to open doors to exciting new possibilities.
                    </p>
                    <div className="flex space-x-4">
                        <motion.a whileHover={{ scale: 1.2 }} href="https://www.facebook.com/masad.rayan.2024/" target='_blank'><FaFacebookF className="text-xl hover:text-[#07A698]" /></motion.a>
                        <motion.a whileHover={{ scale: 1.2 }} href="https://x.com/Masad_Rayan" target='_blank'><FaTwitter className="text-xl hover:text-[#07A698]" /></motion.a>
                        <motion.a whileHover={{ scale: 1.2 }} href="https://www.instagram.com/masad_rayan/" target='_blank'><FaInstagram className="text-xl hover:text-[#07A698]" /></motion.a>
                        <motion.a whileHover={{ scale: 1.2 }} href="https://github.com/MasadRayan" target='_blank'><FaGithub className="text-xl hover:text-[#07A698]" /></motion.a>
                    </div>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Links</h3>
                    <ul className="space-y-2">
                        <NavLink className='px-3 py-2 hover:rounded-lg block hover:text-[#07A698]' to={'/'}>Home</NavLink>
                        <NavLink className='px-3 py-2 hover:rounded-lg block hover:text-[#07A698]' to={'/allClasses'}>All Classes</NavLink>
                        <NavLink className='px-3 py-2 hover:rounded-lg block hover:text-[#07A698]' to={'/teachON'}>Teach on SkillNova</NavLink>

                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Contact</h3>
                    <div className="flex items-start space-x-3 mb-3">
                        <FiPhone className="text-2xl text-[#07A698]" />
                        <div>
                            <p className="font-semibold">24/7 Support</p>
                            <p>+880 1709341256</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3 mb-3">
                        <FiMail className="text-2xl text-[#07A698]" />
                        <div>
                            <p className="font-semibold">Send Message</p>
                            <p>masadrayan2002@gmail.com</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <FiMapPin className="text-2xl text-[#07A698]" />
                        <div>
                            <p className="font-semibold">Our Location</p>
                            <p>Chandgoan R/A, Chattogram, Bangladesh.</p>
                        </div>
                    </div>
                </div>

                {/* Subscribe */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Subscribe</h3>
                    <p className="mb-4">
                        Enter your email address to register to our newsletter subscription
                    </p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Enter email"
                            className="input input-bordered w-full rounded-l-full"
                        />
                        <button className="btn bg-[#07A698] border-none rounded-r-full text-white hover:bg-[#069985] transition-colors duration-200">
                            Subscribe Now
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-10 border-t border-base-300 py-6 text-center text-sm">
                Copyright © 2024 SkillNova | Developed By <span className="font-semibold text-[#07A698]">Masad Rayan</span>. All Rights Reserved
            </div>
        </footer>
    );
};

export default Footer;
