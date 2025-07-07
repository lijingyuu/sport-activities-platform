import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const response = await axios.post('http://localhost:3001/api/register', {
        username,
        email,
        password
      });
      console.log(response.data);
      
      // 弹窗提示
      alert('注册成功');
      
      // 跳转到登录页或首页
      navigate('/login');
    } catch (error) {
      console.error('注册失败:', error.response?.data?.message || error.message);
      alert(`注册失败: ${error.response?.data?.message || error.message}`);
    }
  };

  return (
    <div>
      <h1>用户注册</h1>
      <input
        type="text"
        placeholder="用户名"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="email"
        placeholder="邮箱"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="密码"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleRegister}>注册</button>
    </div>
  );
};

export default Register;
 