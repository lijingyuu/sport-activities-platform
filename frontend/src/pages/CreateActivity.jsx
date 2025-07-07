import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateActivity = () => {
    const [activityData, setActivityData] = useState({
        name: '',
        description: '',
        sport_type: '',
        location: '',
        start_time: '',
        end_time: '',
        max_participants: '',
        cost: 0
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setActivityData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataToSend = {
            ...activityData,
            // 这里假设用户 ID 从登录状态获取，实际使用时需要替换为正确的用户 ID
            created_by: 1 
        };
        console.log('发送到后端的数据:', dataToSend); // 打印发送的数据
        try {
            const response = await axios.post('http://localhost:3001/api/activities', dataToSend);
            console.log(response.data);
            alert('活动创建成功');
            navigate('/');
        } catch (error) {
            console.error('活动创建失败:', error);
            alert('活动创建失败，请重试');
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8 text-center">创建活动</h1>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="mb-4">
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">活动名称</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={activityData.name}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="description" className="block text-gray-700 font-medium mb-2">活动描述</label>
                    <textarea
                        id="description"
                        name="description"
                        value={activityData.description}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="sport_type" className="block text-gray-700 font-medium mb-2">活动类型</label>
                    <select
                        id="sport_type"
                        name="sport_type"
                        value={activityData.sport_type}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                        required
                    >
                        <option value="">请选择活动类型</option>
                        <option value="羽毛球">羽毛球</option>
                        <option value="篮球">篮球</option>
                        <option value="足球">足球</option>
                        <option value="飞盘">飞盘</option>
                        <option value="排球">排球</option>
                        <option value="其他">其他</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label htmlFor="location" className="block text-gray-700 font-medium mb-2">活动地点</label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        value={activityData.location}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="start_time" className="block text-gray-700 font-medium mb-2">开始时间</label>
                    <input
                        type="datetime-local"
                        id="start_time"
                        name="start_time"
                        value={activityData.start_time}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="end_time" className="block text-gray-700 font-medium mb-2">结束时间</label>
                    <input
                        type="datetime-local"
                        id="end_time"
                        name="end_time"
                        value={activityData.end_time}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="max_participants" className="block text-gray-700 font-medium mb-2">最大参与人数</label>
                    <input
                        type="number"
                        id="max_participants"
                        name="max_participants"
                        value={activityData.max_participants}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="cost" className="block text-gray-700 font-medium mb-2">活动费用</label>
                    <input
                        type="number"
                        id="cost"
                        name="cost"
                        value={activityData.cost}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded"
                        min="0"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    创建活动
                </button>
            </form>
        </div>
    );
};

export default CreateActivity;
