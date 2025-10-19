import React from 'react';
import Slides from "/src/components/slides/Slides.jsx";
import Counselors from '../Counselors/Counselors';
const Home = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <Slides></Slides>
            <Counselors></Counselors>
        </div>
    );
};

export default Home;