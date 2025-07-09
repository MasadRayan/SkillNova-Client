import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { ScrollRestoration } from 'react-router';
import CompanyMarquee from '../../Components/CompanyMarquee/CompanyMarquee';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <CompanyMarquee></CompanyMarquee>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default Home;