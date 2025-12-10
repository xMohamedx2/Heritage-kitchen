import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal, User } from 'lucide-react';

const FeedCard = ({ post }) => {
    const [liked, setLiked] = useState(false);

    return (
        <div className="glass-panel" style={{
            marginBottom: '32px',
            borderRadius: '24px', // Softer feel
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.6)',
            boxShadow: '0 10px 40px -10px rgba(0,0,0,0.05)'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px',
                justifyContent: 'space-between'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'var(--gradient-brand)',
                        padding: '2px', // Gradient border effect
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            backgroundColor: 'white',
                            display: 'flex', // Center image if needed
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {post.author?.profile_picture ? (
                                <img src={post.author.profile_picture} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <User size={20} color="var(--color-charcoal)" />
                            )}
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: 600, fontSize: '15px', color: 'var(--color-charcoal)' }}>
                            @{post.author?.username || 'chef'}
                        </span>
                        {/* Optional location or time could go here */}
                    </div>
                </div>
                <MoreHorizontal size={24} color="var(--color-charcoal)" style={{ opacity: 0.6 }} />
            </div>

            {/* Media - Vertical Optimization */}
            <Link to={`/post/${post._id}`} style={{ display: 'block', position: 'relative' }}>
                <div style={{
                    width: '100%',
                    aspectRatio: '4/5',
                    backgroundColor: '#f3f4f6',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {post.type === 'video' ? (
                        <video
                            src={post.media_url}
                            controls
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onClick={(e) => e.preventDefault()}
                        />
                    ) : (
                        <img
                            src={post.media_url}
                            alt={post.story_text}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    )}
                </div>
            </Link>

            {/* Actions */}
            <div style={{ padding: '16px' }}>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
                    <Heart
                        size={28}
                        fill={liked ? 'var(--color-burgundy)' : 'none'}
                        color={liked ? 'var(--color-burgundy)' : 'var(--color-charcoal)'}
                        strokeWidth={1.5}
                        onClick={() => setLiked(!liked)}
                        style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                    />
                    <MessageCircle size={28} color="var(--color-charcoal)" strokeWidth={1.5} />
                    <Share2 size={28} color="var(--color-charcoal)" strokeWidth={1.5} />
                </div>

                {/* Engagement & Caption */}
                <div style={{ fontSize: '15px', lineHeight: 1.5 }}>
                    <div style={{ fontWeight: 600, marginBottom: '8px' }}>
                        {post.likes?.length || 0} likes
                    </div>

                    <div style={{ marginBottom: '8px' }}>
                        <span style={{ fontWeight: 600, marginRight: '6px' }}>@{post.author?.username || 'chef'}</span>
                        <span style={{ color: '#4b5563' }}>{post.story_text}</span>
                    </div>

                    {/* Tags */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                        {post.tags?.map((tag, i) => (
                            <span key={i} style={{
                                color: 'var(--color-indigo)',
                                fontSize: '13px',
                                fontWeight: 500
                            }}>#{tag}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeedCard;
