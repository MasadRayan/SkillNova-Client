import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { ScrollRestoration } from 'react-router';
import CompanyMarquee from '../../Components/CompanyMarquee/CompanyMarquee';
import HowWeStartJourney from '../../Components/HowWeStartJourney/HowWeStartJourney';
import BecomeInstructorSection from '../../Components/BecomeInstructorSection/BecomeInstructorSection';
import OurHeadquater from '../../Components/OurHeadquater/OurHeadquater';
import FAQ from '../../Components/FAQ/FAQ';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HowWeStartJourney></HowWeStartJourney>
            <BecomeInstructorSection></BecomeInstructorSection>
            <CompanyMarquee></CompanyMarquee>
            <FAQ></FAQ>
            <OurHeadquater></OurHeadquater>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default Home;