import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const ActivityDetail = () => {
  const { activityId } = useParams();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchActivityDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/activities/${activityId}`);
        console.log('活动详情响应数据:', response.data); 
        setActivity(response.data);
      } catch (err) {
        setError('获取活动详情失败，请稍后重试');
        console.error('获取活动详情出错:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivityDetail();
  }, [activityId]);

  const handleRegister = async () => {
    if (!user) {
      alert('请先登录');
      navigate('/login');
      return;
    }

    if (activity && activity.registered_count >= activity.max_participants) {
      alert('该活动已报满');
      return;
    }

    try {
      const response = await axios.post(`http://localhost:3001/api/activities/${activityId}/register`, {
        userId: user.id
      });
      alert(response.data.message);
      const newResponse = await axios.get(`http://localhost:3001/api/activities/${activityId}`);
      setActivity(newResponse.data);
    } catch (err) {
      alert('报名失败，请稍后重试');
      console.error('报名出错:', err);
    }
  };

  const handleCancelRegistration = async () => {
    if (!user) {
      alert('请先登录');
      navigate('/login');
      return;
    }

    if (!activity.registered_users || !activity.registered_users.some(registeredUser => registeredUser.id === user.id)) {
      alert('您未报名该活动');
      return;
    }

    try {
      const response = await axios.post(`http://localhost:3001/api/activities/${activityId}/cancel`, {
        userId: user.id
      });
      alert(response.data.message);
      const newResponse = await axios.get(`http://localhost:3001/api/activities/${activityId}`);
      setActivity(newResponse.data);
    } catch (err) {
      alert('取消失败，请稍后重试');
      // 打印详细错误信息
      console.error('取消报名出错:', err.response?.data || err.message);
    }
  };

  const handleDeleteActivity = async () => {
    if (!user) {
      alert('请先登录');
      navigate('/login');
      return;
    }

    if (activity.created_by !== user.id) {
      alert('您没有权限删除此活动');
      return;
    }

    if (window.confirm('确定要删除此活动吗？删除后将无法恢复。')) {
      try {
        await axios.delete(`http://localhost:3001/api/activities/${activityId}`);
        alert('活动删除成功');
        // 修改跳转逻辑
        navigate(`/?refetch=${encodeURIComponent('true')}`);
        
      } catch (err) {
        alert('删除活动失败，请稍后重试');
        console.error('删除活动出错:', err);
      }
    }
  };

  if (loading) return <div className="text-center py-20 text-xl">加载中...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!activity) return <div className="text-center py-20 text-orange-500">未找到该活动</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">活动详情 - {activity.name}</h1>
      <p className="mb-2 text-gray-800">类型: {activity.sport_type}</p>
      <p className="mb-2 text-gray-800">地点: {activity.location}</p>
      <p className="text-gray-800">时间: {activity.start_time} - {activity.end_time}</p>
      <p className="text-gray-800">创建者 ID: {activity.created_by}</p>
      <p className="text-gray-800">创建者用户名: {activity.username}</p>
      <p className="text-gray-800">人数: {activity.registered_count || 0}/{activity.max_participants || '无限制'}</p>
      <p className="text-gray-800">价格: {activity.cost} 元</p>
      
      {/* 按钮保持原有背景色，仅修改文字颜色 */}
      <div className="mb-8">
        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-blue-500 focus:ring-offset-2 mr-4"
          onClick={handleRegister}
        >
          报名
        </button>
        <button
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-red-500 focus:ring-offset-2 mr-4"
          onClick={handleCancelRegistration}
        >
          取消报名
        </button>
        {activity.created_by === user.id && (
          <button
            className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-gray-500 focus:ring-offset-2"
            onClick={handleDeleteActivity}
          >
            删除
          </button>
        )}
      </div>

      {/* 仅创建者可见的报名用户列表 */}
      {user && activity && user.id === activity.created_by && (
        <>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">已报名用户列表</h2>
          {activity.registered_users && activity.registered_users.length > 0 ? (
            <ul className="list-disc list-inside">
              {activity.registered_users.map(registeredUser => (
                <li key={registeredUser.id} className="text-gray-800">
                  {registeredUser.username} ({registeredUser.email})
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-800">暂无报名用户</p>
          )}
        </>
      )}


      
      {/* 评论区按钮 */}
      <Link to={`/activity/${activityId}/comments`}>
        <button className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-green-500 focus:ring-offset-2">
          评论区
        </button>
      </Link>
    </div>
  );
};

export default ActivityDetail;
