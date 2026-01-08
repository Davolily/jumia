import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Categories from '../components/Categories';
import DealOfTheDay from '../components/DealOfTheDay';
import TrendingProducts from '../components/TrendingProducts';

const Home = () => {
    return (
        <>
            <Hero />
            <Features />
            <Categories />
            <DealOfTheDay />
            <TrendingProducts />
        </>
    );
};

export default Home;
