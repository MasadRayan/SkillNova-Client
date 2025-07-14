import React from 'react';
import { motion } from 'framer-motion';
import { FaChalkboardTeacher } from 'react-icons/fa';
import image from '../../assets/become-teacher.png'
import { div } from 'framer-motion/client';

const BecomeInstructorSection = () => {
    return (
        <div className='py-16'>
            <div className='text-center font-bold mb-5'>
                <h2 className='text-4xl font-extrabold'>Become an  <span className='text-[#07A698]'>Instructor</span></h2>
            </div>
            <div
                className="container mx-auto px-6  flex flex-col md:flex-row items-center gap-12"
                data-aos="zoom-in-up"
                data-aos-easing="ease-out-cubic"
                data-aos-duration="2500"
            >
                {/* LEFT IMAGE */}
                <div
                    className="rounded-3xl"

                >
                    <img
                        src={image}
                        alt="Instructor teaching"
                        className=" rounded-3xl object-cover"
                    />
                </div>

                {/* RIGHT CONTENT */}
                <div className="flex-1 space-y-6" >
                    <button className="btn btn-outline btn-sm rounded-full text-[#07A698] border-[#07A698] hover:bg-[#07A698] hover:text-white transition duration-300">
                        Become an Instructor
                    </button>

                    <h2 className="text-2xl font-medium leading-tight">
                        Share Your Knowledge, Inspire Learners
                    </h2>

                    <p className="text-gray-600 text-[16px]">
                        Join our community of experts and empower students around the world.
                        Turn your skills and experience into engaging courses that make a real difference,
                        while building your personal brand and unlocking new opportunities.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold bg-[#07A698] hover:bg-[#066f5e] transition duration-300"
                    >
                        <FaChalkboardTeacher className="text-xl" />
                        Become an Instructor
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default BecomeInstructorSection;
