import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import ActivityCard from '../components/ActivityCard';
import { Link } from 'react-router-dom';

const Home = () => {
    const [activities, setActivities] = useState([]);
    const [filteredActivities, setFilteredActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchError, setSearchError] = useState(null);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const response = await axios.get('/api/activities');
                // 检查返回数据是否为数组，若不是则初始化为空数组
                const data = Array.isArray(response.data) ? response.data : [];
                setActivities(data);
                setFilteredActivities(data);
            } catch (err) {
                setError('获取活动列表失败，请稍后重试');
                console.error('获取活动列表出错:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, []);

    const handleSearch = async (searchTerm) => {
        if (!searchTerm) {
            setFilteredActivities(activities);
            setSearchError(null);
            return;
        }
        
        try {
            const requestUrl = 'http://localhost:3001/api/activities/search';
            const response = await axios.post(requestUrl, { keyword: searchTerm });
            if (response.data.fault) {
                setSearchError(response.data.fault);
                // alert(response.data.fault);
                setFilteredActivities([]);
            } else {
                const data = Array.isArray(response.data) ? response.data : [];
                setFilteredActivities(data);
                setSearchError(null);
            }

        } catch (err) {
            setError('搜索活动失败，请稍后重试');
            console.error('搜索活动出错:', err);
        }
    };

    if (loading) return <div className="text-center py-20 text-xl">加载中...</div>;
    if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-center">运动活动平台首页</h1>
            <div className="text-center mb-8">
                <Link to="/register">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-blue-500 focus:ring-offset-2 mr-4">
                        注册
                    </button>
                </Link>
                <Link to="/login">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-blue-500 focus:ring-offset-2 mr-4">
                        登录
                    </button>
                </Link>
                <Link to="/create-activity">
                    <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-green-500 focus:ring-offset-2">
                        创建活动
                    </button>
                </Link>
            </div>
            <SearchBar onSearch={handleSearch} />
            {searchError && (
                <div className="text-center py-20 text-orange-500">{searchError}</div>
            )}
            {Array.isArray(filteredActivities) ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredActivities.map(activity => (
                        <ActivityCard key={activity.id} activity={activity} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-red-500">活动数据格式错误</div>
            )}
        </div>
    );
};

export default Home;
