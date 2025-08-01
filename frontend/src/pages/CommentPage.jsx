import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const CommentPage = () => {
  const { activityId } = useParams();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const { user } = useAuth();

  // 获取评论列表
  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/activities/${activityId}/comments`);
      setComments(response.data);
    } catch (error) {
      console.error('获取评论列表出错:', error);
    }
  };

  // 发表评论
  const handleSubmitComment = async () => {
    if (!user) {
      alert('请先登录');
      return;
    }
    if (newComment.trim() === '') {
      alert('请输入评论内容');
      return;
    }
    try {
      await axios.post(`http://localhost:3001/api/activities/${activityId}/comments`, {
        userId: user.id,
        content: newComment
      });
      setNewComment('');
      fetchComments(); // 发表成功后重新获取评论列表
    } catch (error) {
      console.error('发表评论出错:', error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [activityId]);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-gray-800 text-3xl font-bold mb-8 text-center">活动 {activityId} 的评论</h1>
      <div className="mb-8 flex">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="请输入评论内容"
          className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
        <button
          onClick={handleSubmitComment}
          className="bg-blue-600 text-white px-6 py-3 rounded-r-lg hover:bg-blue-700 focus:outline-none focus:ring-blue-500 focus:ring-offset-2"
        >
          发表评论
        </button>
      </div>
      <div>
        <h2 className="text-gray-800 text-2xl font-bold mb-4">评论列表</h2>
        {comments.length > 0 ? (
          <ul className="divide-y divide-gray-300">
            {comments.map((comment) => (
              <li key={comment.id} className="py-4">
                <p className="text-gray-800 text-sm font-bold">{comment.username}</p>
                <p className="text-gray-800 text-sm">{comment.content}</p>
              </li>
            ))}
          </ul>
      ) : (
          <p className='text-gray-800 text-sm'>暂无评论</p>
        )}
      </div>
    </div>
  );
};

export default CommentPage;
