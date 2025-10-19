import React, { useEffect, useState } from 'react';
import Counselor from '../Counselor/Counselor';
import CategoryButton from '../CategoryButton/CategoryButton';

const Counselors = () => {
    const [counselors, setCounselors] = useState([]);
    useEffect(() => {
        fetch('counselorData.JSON')
            .then(res => res.json())
            .then(data => setCounselors(data))
    }, [])
    const [activeCategory, setActiveCategory] = useState('All Counselors');
    const handleActiveClick=(category)=>{
        console.log(category);
        setActiveCategory(category);
    }
    const uniqueCategories = ['All Counselors', ...new Set(counselors.map(counselor => counselor.category) || '')];
    const filteredCounselors = (activeCategory === 'All Counselors' ? counselors : counselors.filter(counselor => counselor.category === activeCategory));
    
    return (
        <div className='mb-8 px-4'> 
            <h3 className='text-3xl md:text-5xl text-center my-8 font-bold'>Explore Available Counselors</h3>
            
            {/* FIX: Change layout to stacking (flex-col) on mobile, and horizontal (flex-row) on larger screens */}
            <div className='flex flex-col md:flex-row gap-8 items-start'> 
                
                {/* CATEGORY FILTER - WIDGET */}
                <div className='flex flex-row md:flex-col gap-2 w-full md:w-auto overflow-x-auto p-2 md:p-0'>
                    {
                        uniqueCategories.map(category => <CategoryButton
                            key={category}
                            text={category}
                            onClick={() => handleActiveClick(category)}
                            isActive={category === activeCategory}
                        >
                        </CategoryButton>)
                    }
                </div>
                
                {/* COUNSELOR CARDS GRID */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full'> 
                    {
                        filteredCounselors.map(counselor => <Counselor key={counselor.service_name} counselor={counselor} id={counselor.category}></Counselor>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Counselors;
