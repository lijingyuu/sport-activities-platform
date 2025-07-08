import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Register from '../pages/Register';
import Login from '../pages/Login';
import CreateActivity from '../pages/CreateActivity';
import MyActivities from '../pages/MyActivities';
import ActivityDetail from '../pages/ActivityDetail'; // 确保正确导入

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
    path: '/activity/:activityId', // 确保路径配置正确
    element: <ActivityDetail />,
  },
]);

export default router;