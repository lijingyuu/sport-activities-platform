import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:3001/api/login', {
        email,
        password
      });
      console.log('登录响应:', response.data);
      login(response.data.user);
      navigate('/');
    } catch (error) {
      console.error('登录失败:', error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-amber-50 flex items-center justify-center"> {/* 添加 w-full */}
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full mx-4"> {/* 添加 mx-4 防止溢出 */}
        <h1 className="text-gray-700 text-2xl font-bold mb-6 text-center">用户登录</h1>
        <input
          className="w-full mb-4 p-2 border rounded focus:ring-2 focus:ring-amber-200 focus:outline-none"
          type="email"
          placeholder="邮箱"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full mb-4 p-2 border rounded focus:ring-2 focus:ring-amber-200 focus:outline-none"
          type="password"
          placeholder="密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button 
          className="w-full bg-amber-900 text-white py-2 rounded hover:bg-amber-500 transition-colors"
          onClick={handleLogin}>登录</button>
      </div>
    </div>
  );
};

export default Login;
