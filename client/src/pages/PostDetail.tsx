import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { ArrowLeft, Send } from 'lucide-react';

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPost();
    }, [id]);

    const fetchPost = async () => {
        try {
            const response = await fetch(`http://localhost:5001/api/posts/${id}`);
            if (!response.ok) throw new Error('Post not found');
            const data = await response.json();
            setPost(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) return navigate('/login');

        try {
            const response = await fetch(`http://localhost:5001/api/posts/comment/${id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify({ text: comment })
            });

            if (response.ok) {
                setComment('');
                fetchPost(); // Refresh
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="container">Loading...</div>;
    if (!post) return <div className="container">Post not found.</div>;

    return (
        <div className="container" style={{ paddingBottom: '80px' }}>
            <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', padding: '16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ArrowLeft size={20} /> Back
            </button>

            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '24px' }}>
                {post.type === 'video' ? (
                    <video src={post.media_url} controls style={{ width: '100%', display: 'block' }} />
                ) : (
                    <img src={post.media_url} alt="post" style={{ width: '100%', display: 'block' }} />
                )}
            </div>

            <h1>{post.story_text.split('.')[0]}...</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '16px 0' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#ddd', overflow: 'hidden' }}>
                    {post.author?.profile_picture && <img src={post.author.profile_picture} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                </div>
                <div>
                    <div style={{ fontWeight: 600 }}>@{post.author?.username}</div>
                    <div style={{ fontSize: '14px', color: 'var(--color-indigo)' }}>{post.culture}</div>
                </div>
            </div>

            <p style={{ lineHeight: '1.6', marginBottom: '24px' }}>{post.story_text}</p>

            {post.ingredients && post.ingredients.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                    <h3>Ingredients</h3>
                    <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
                        {post.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                    </ul>
                </div>
            )}

            {post.instructions && post.instructions.length > 0 && (
                <div style={{ marginBottom: '24px' }}>
                    <h3>Instructions</h3>
                    <ol style={{ marginLeft: '20px', marginTop: '8px' }}>
                        {post.instructions.map((step, i) => <li key={i} style={{ marginBottom: '8px' }}>{step}</li>)}
                    </ol>
                </div>
            )}

            <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '32px 0' }} />

            <h3>Comments ({post.comments.length})</h3>

            <div style={{ margin: '16px 0' }}>
                {post.comments.map((c, i) => (
                    <div key={i} style={{ marginBottom: '16px', background: 'white', padding: '12px', borderRadius: '8px' }}>
                        <div style={{ fontWeight: 600, fontSize: '14px' }}>user {c.user}</div>
                        <div>{c.text}</div>
                    </div>
                ))}
            </div>

            <form onSubmit={handleComment} style={{ display: 'flex', gap: '8px' }}>
                <input
                    type="text"
                    value={comment}
                    onChange={e => setComment(e.target.value)}
                    placeholder="Add a comment..."
                    style={{ flex: 1, padding: '12px', borderRadius: 'var(--radius-full)', border: '1px solid #ddd' }}
                />
                <Button type="submit" variant="primary" style={{ padding: '12px', borderRadius: '50%' }}>
                    <Send size={20} />
                </Button>
            </form>
        </div>
    );
};

export default PostDetail;
