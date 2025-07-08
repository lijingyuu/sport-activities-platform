import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Register from '../pages/Register';
import Login from '../pages/Login';
import CreateActivity from '../pages/CreateActivity';
import MyActivities from '../pages/MyActivities';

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
]);

export default router;