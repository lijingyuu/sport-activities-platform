import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>运动活动平台首页</h1>
      <Link to="/register">
        <button>注册</button>
      </Link>
      <Link to="/login">
        <button>登录</button>
      </Link>
    </div>
  );
};

export default Home;
