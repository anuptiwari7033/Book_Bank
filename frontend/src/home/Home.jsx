import React from 'react'
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
import Facecard from "../components/Facecard";

const Home = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <Facecard />
      <Footer />
    </>
  );
};

export default Home;
