import React from 'react';
import Marquee from 'react-fast-marquee';
import image1 from '../../assets/1.svg';
import image2 from '../../assets/2.svg';
import image3 from '../../assets/3.svg';
import image4 from '../../assets/4.svg';
import image5 from '../../assets/5.svg';
import image6 from '../../assets/6.svg';

const CompanyMarquee = () => {
    const images = [image1, image2, image3, image4, image5, image6];

    return (
        <section className="py-10 ">
            <div className="mx-auto px-4">
                <h2 className="text-3xl md:text-5xl mb-5 font-bold text-center">Our Trusted <span className='text-[#07A698]'>Partners</span></h2>

                <Marquee pauseOnHover speed={50} gradient={false} className='bg-white py-10 rounded-2xl'>
                    {images.map((logo, idx) => (
                        <div key={idx} className="mx-16 flex items-center">
                            <img src={logo} alt={`Client Logo ${idx + 1}`} className="h-10 object-contain" />
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    );
};

export default CompanyMarquee;
