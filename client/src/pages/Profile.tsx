import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FeedCard from '../components/FeedCard';
import Button from '../components/Button';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (!token || !storedUser) {
            navigate('/login');
            return;
        }

        setUser(JSON.parse(storedUser));
        // Ideally fetch full user profile + posts from backend
        // For MVP, just fetching all posts and filtering (not efficient but works for now)
        // or better: Implement /api/users/:id/posts endpoint. 
        // I'll stick to fetching all posts and filtering client side for MVP speed if that endpoint isn't ready,
        // but better to just fetch user details if I had the endpoint ready.
        // I'll implementing a quick client-side filter of the main feed for now as I did not implement a specific user-posts endpoint.
        fetchPosts(JSON.parse(storedUser).id);

    }, [navigate]);

    const fetchPosts = async (userId) => {
        try {
            const response = await fetch('http://localhost:5001/api/posts');
            const data = await response.json();
            const userPosts = data.filter(post => post.author._id === userId || post.author === userId);
            setPosts(userPosts);
        } catch (err) {
            console.error(err);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return <div className="container">Loading...</div>;

    return (
        <div className="container">
            <div style={{ padding: '24px 0', textAlign: 'center' }}>
                <div style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    background: 'var(--color-burgundy)',
                    margin: '0 auto 16px auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '32px',
                    fontWeight: 'bold'
                }}>
                    {user.username[0].toUpperCase()}
                </div>
                <h2>{user.display_name || user.username}</h2>
                <p style={{ color: 'var(--color-indigo)', margin: '8px 0' }}>{user.cultural_background}</p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', margin: '16px 0' }}>
                    <div><strong>{posts.length}</strong> Posts</div>
                    <div><strong>0</strong> Followers</div>
                    <div><strong>0</strong> Following</div>
                </div>

                <Button variant="outline" onClick={logout} style={{ fontSize: '14px', padding: '8px 16px' }}>Log Out</Button>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid #eee', marginBottom: '24px' }} />

            <div className="profile-feed">
                {posts.map(post => (
                    <FeedCard key={post._id} post={post} />
                ))}
                {posts.length === 0 && <p style={{ textAlign: 'center', color: '#888' }}>No posts yet.</p>}
            </div>
        </div>
    );
};

export default Profile;
