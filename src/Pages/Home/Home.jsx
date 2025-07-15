import React, { useEffect } from 'react';
import Banner from '../../Components/Banner/Banner';
import { ScrollRestoration } from 'react-router';
import CompanyMarquee from '../../Components/CompanyMarquee/CompanyMarquee';
import HowWeStartJourney from '../../Components/HowWeStartJourney/HowWeStartJourney';
import BecomeInstructorSection from '../../Components/BecomeInstructorSection/BecomeInstructorSection';
import OurHeadquater from '../../Components/OurHeadquater/OurHeadquater';
import FAQ from '../../Components/FAQ/FAQ';
import ReviewSection from '../../Components/ReviewSection/ReviewSection';
import TopClasses from '../../Components/TopClasses/TopClasses';
import DashboardStats from '../../Components/DashboardStats/DashboardStats';

const Home = () => {
    useEffect(() => {
        document.title = "Home";
    }, []);
    return (
        <div>
            <Banner></Banner>
            <HowWeStartJourney></HowWeStartJourney>
            <TopClasses></TopClasses>
            <BecomeInstructorSection></BecomeInstructorSection>
            <CompanyMarquee></CompanyMarquee>
            <FAQ></FAQ>
            <ReviewSection></ReviewSection>
            <DashboardStats></DashboardStats>
            <OurHeadquater></OurHeadquater>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default Home;