import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { ScrollRestoration } from 'react-router';
import CompanyMarquee from '../../Components/CompanyMarquee/CompanyMarquee';
import HowWeStartJourney from '../../Components/HowWeStartJourney/HowWeStartJourney';
import BecomeInstructorSection from '../../Components/BecomeInstructorSection/BecomeInstructorSection';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HowWeStartJourney></HowWeStartJourney>
            <BecomeInstructorSection></BecomeInstructorSection>
            <CompanyMarquee></CompanyMarquee>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default Home;