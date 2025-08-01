import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Register from '../pages/Register';
import Login from '../pages/Login';
import CreateActivity from '../pages/CreateActivity';
import MyActivities from '../pages/MyActivities';
import ActivityDetail from '../pages/ActivityDetail';
// 确保正确导入 CommentPage 组件，如果文件不存在需要创建
import CommentPage from '../pages/CommentPage'; 
import MyOrders from '../pages/MyOrders'; // 导入 MyOrders 组件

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
  {
    path: '/activity/:activityId/comments',
    element: <CommentPage />,
  },
  {
    path: '/my-orders', // 添加新路由
    element: <MyOrders />, 
  },
]);

export default router;