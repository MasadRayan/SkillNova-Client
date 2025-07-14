import React from 'react';
import { useQuery } from '@tanstack/react-query';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Loading from '../../Components/Loading/Loading';
import sideImage from '../../assets/funfact-img.png'
import { div } from 'framer-motion/client';


const DashboardStats = () => {
    const axiosSecure = useAxiosSecure();
    const { ref, inView } = useInView({
        triggerOnce: false,
        threshold: 0.3
    });

    // Fetch dashboard stats
    const { data = {}, isLoading } = useQuery({
        queryKey: ['dashboardStats'],
        queryFn: async () => {
            const res = await axiosSecure.get('/dashboard/overview');
            return res.data;
        }
    });

    if (isLoading) return <Loading />;

    return (
        <div className='my-10'>
            <h2 className="text-4xl font-extrabold text-center mb-7">
                Platform <span className="text-[#07A698]">Overview</span>
            </h2>
            <section
                ref={ref}
                className="bg-[#07A698] py-12 md:py-10 px-6 rounded-3xl max-w-7xl mx-auto  flex flex-col md:flex-row items-center gap-10"
            >
                {/* Left image with rounded right edge */}
                <div className="relative flex-1 w-full md:w-auto">
                    <div className="overflow-hidden rounded-3xl rounded-br-[150px]">
                        <img
                            src={sideImage}
                            className="object-cover w-full h-full"
                        />
                    </div>
                </div>

                <div className="flex-1 flex justify-center items-center gap-8 text-white text-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-1">
                            {inView && <CountUp end={data.totalUsers} duration={3} />}+
                        </h2>
                        <p className="">Total User</p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold mb-1">
                            {inView && <CountUp end={data.totalClasses} duration={3} />}+
                        </h2>
                        <p className="">Classes completed</p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold mb-1">
                            {inView && <CountUp end={data.totalEnrollments} duration={3} />}+
                        </h2>
                        <p className="">Student enrolled</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DashboardStats;
