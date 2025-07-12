import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import router from './router/index'; 
import { AuthProvider } from './contexts/AuthContext';
// 引入包含 Tailwind CSS 的样式文件
import './index.css'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <div className="min-h-screen min-w-full flex flex-col bg-stone-300"> {/* 新增布局容器 */}
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </div>
  </React.StrictMode>
);