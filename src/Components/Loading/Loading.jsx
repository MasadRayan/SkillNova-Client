import React from 'react';
import { motion } from 'framer-motion';
import logo from '../../assets/logo.jpg'

const Loading = () => {
    return (
        <div className="fixed inset-0 flex justify-center items-center bg-white z-50">
            <div className="relative w-24 h-24">
                {/* Spinning Arc */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: 'linear',
                    }}
                    className="absolute w-full h-full border-t-4 border-r-4 border-[#07A698] border-opacity-70 rounded-full"
                    style={{
                        borderBottom: 'none',
                        borderLeft: 'none',
                    }}
                />

                {/* Center Icon */}
                <div className="absolute inset-0 flex justify-center items-center text-[#07A698] text-3xl">
                    <img src={logo} alt="" className='h-10 w-10' />
                </div>
            </div>
        </div>
    );
};

export default Loading;
