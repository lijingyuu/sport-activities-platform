import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateActivity from './pages/CreateActivity';
import MyActivities from './pages/MyActivities'; // 引入新页面
import CommentPage from './pages/CommentPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/create-activity',
    element: <CreateActivity />,
  },
  {
    path: '/my-activities',
    element: <MyActivities />, // 添加新路由
  },
  {
    path: '/activity/:activityId/comments',
    element: <CommentPage />,
  },
]);

export default router;
