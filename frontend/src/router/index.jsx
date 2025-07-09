import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Register from '../pages/Register';
import Login from '../pages/Login';
import CreateActivity from '../pages/CreateActivity';
import MyActivities from '../pages/MyActivities';
import ActivityDetail from '../pages/ActivityDetail';
import MyOrders from '../pages/MyOrders'; // 确保路径正确

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/create-activity',
    element: <CreateActivity />,
  },
  {
    path: '/my-activities',
    element: <MyActivities />,
  },
  {
    path: '/activity/:activityId',
    element: <ActivityDetail />,
  },
  // 添加 /my-orders 路由
  {
    path: '/my-orders',
    element: <MyOrders />,
  },
]);

export default router;