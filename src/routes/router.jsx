import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Main from '../layouts/Main/Main';
import Home from '../components/Home/Home';
import ErrorPage from '../components/ErrorPage/ErrorPage';
import AuthLayout from '../layouts/AuthLayout/AuthLayout';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import CounselorDetails from '../pages/CounselorDetails/CounselorDetails';
import PrivateRoute from './PrivateRoute';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Main></Main>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },

    ]
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ]
  },
  {
    path: "/details/:ID",
    element: 
    <PrivateRoute>
      <CounselorDetails></CounselorDetails>
    </PrivateRoute>,
  }
]);

export default router;