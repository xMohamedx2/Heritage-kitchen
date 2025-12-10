import React, { useEffect, useState } from 'react';
import FeedCard from '../components/FeedCard';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const trendingCultures = [
        { name: 'Italian', icon: '🍝' },
        { name: 'Mexican', icon: '🌮' },
        { name: 'Indian', icon: '🍛' },
        { name: 'Japanese', icon: '🍱' },
        { name: 'Lebanese', icon: '🧆' },
        { name: 'Thai', icon: '🍜' },
    ];

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await fetch('http://localhost:5001/api/posts');
            const data = await response.json();
            setPosts(data);
        } catch (err) {
            console.error('Error fetching posts:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
            <div style={{ color: 'var(--color-burgundy)', fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>
                Exploring flavors...
            </div>
        </div>
    );

    return (
        <div className="container">
            {/* Header */}
            <header style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '24px 0 16px',
                position: 'sticky',
                top: 0,
                zIndex: 800,
                backgroundColor: 'var(--color-off-white)' // Opaque background for sticky feel
            }}>
                <h1 style={{
                    fontSize: '28px',
                    letterSpacing: '-0.5px'
                }}>Heritage Kitchen</h1>
            </header>

            {/* Trending Cultures Bar */}
            <section style={{
                marginBottom: '24px',
                overflowX: 'auto',
                whiteSpace: 'nowrap',
                paddingBottom: '8px',
                maskImage: 'linear-gradient(to right, black 90%, transparent 100%)'
            }} className="hide-scrollbar">
                <div style={{ display: 'flex', gap: '12px' }}>
                    {trendingCultures.map((culture, index) => (
                        <div key={index} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-full)',
                            background: 'white',
                            border: '1px solid var(--color-gray-soft)',
                            boxShadow: 'var(--shadow-sm)',
                            flexShrink: 0,
                            cursor: 'pointer'
                        }}>
                            <span style={{ fontSize: '18px' }}>{culture.icon}</span>
                            <span style={{
                                fontSize: '14px',
                                fontWeight: 500,
                                color: 'var(--color-charcoal)'
                            }}>{culture.name}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Feed */}
            <div className="feed" style={{ paddingBottom: '80px' }}>
                {posts.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        marginTop: '60px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '16px'
                    }}>
                        <div style={{
                            fontSize: '48px',
                            color: 'var(--color-gray-soft)'
                        }}>🍽️</div>
                        <div>
                            <p style={{
                                fontSize: '18px',
                                fontWeight: 600,
                                color: 'var(--color-charcoal)',
                                marginBottom: '8px'
                            }}>No stories yet...</p>
                            <p style={{
                                fontSize: '14px',
                                color: 'var(--color-burgundy)',
                                cursor: 'pointer',
                                fontWeight: 500
                            }}>Be the first to share your heritage</p>
                        </div>
                    </div>
                ) : (
                    posts.map(post => (
                        <FeedCard key={post._id} post={post} />
                    ))
                )}
            </div>
        </div>
    );
};

export default Home;
