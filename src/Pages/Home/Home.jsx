import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { ScrollRestoration } from 'react-router';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default Home;