import React from 'react';
import Header from '../../components/Header/Header';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div>
            <div className='w-11/12 mx-auto'>
                <Header></Header>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default AuthLayout;