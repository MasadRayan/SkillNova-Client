import React from 'react';
import logo from '../../assets/logo.jpg'
import { Link } from 'react-router';

const Logo = () => {
    return (
        <Link to={'/'}>
            <div className=' flex justify-center items-end'>
                <img src={logo} alt="" className='w-12 h-12' />
                <p className=' text-3xl left-13 top-2'>Skill<span className='font-extrabold text-[#07A698]'>Nova</span></p>
            </div>
        </Link>
    );
};

export default Logo;