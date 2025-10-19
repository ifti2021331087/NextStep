import React from 'react';
import './Counselor.css'; // Assuming you rename your CSS file to Counselor.css
import { Link } from 'react-router-dom';

const Counselor = ({ counselor }) => {
    const {
        id,
        image, 
        service_name, 
        pricing, 
        rating, 
        counselor: counselor_name
    } = counselor;
    
    return (
        <div className="card bg-base-100 w-full shadow-xl border-1"> 
            <figure className="px-1 py-1 pt-6">
                <img
                    src={image}
                    alt={`${counselor_name}'s profile`}
                    className="rounded-full w-32 h-32 object-cover mx-auto ring-4 ring-indigo-200"
                />
            </figure>
            <div className="card-body items-center text-center p-6">
                <h2 className="text-2xl font-bold text-gray-800">{counselor_name}</h2>
                <p className="text-base font-medium text-indigo-600 mb-3">{service_name}</p>
                
                <div className="flex justify-between w-full text-lg border-t pt-2 mt-2">
                    <p className="text-gray-600 font-semibold">Price: {pricing}</p>
                    <p className="text-yellow-500 font-bold flex items-center">
                        <span className="text-2xl mr-1">★</span>{rating}
                    </p>
                </div>

                <div className="card-actions mt-6">
                    <Link to={`/details/${id}`} className="btn btn-primary bg-indigo-600 hover:bg-indigo-700 border-none text-white px-8 py-3 rounded-full">
                        Learn More
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Counselor;
