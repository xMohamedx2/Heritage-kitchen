import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const CreatePost = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        media_url: '',
        story_text: '',
        culture: '',
        tags: ''
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        // Convert comma separated tags to array
        const tagArray = formData.tags.split(',').map(tag => tag.trim());

        try {
            const response = await fetch('http://localhost:5001/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify({ ...formData, tags: tagArray })
            });

            if (response.ok) {
                navigate('/');
            } else {
                alert('Failed to post');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container">
            <h1 className="page-title">Share Your Story</h1>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>

                <label style={labelStyle}>Media URL (Image/Video)</label>
                <input
                    type="url"
                    name="media_url"
                    placeholder="https://example.com/image.jpg"
                    value={formData.media_url}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />

                <label style={labelStyle}>Story / Caption</label>
                <textarea
                    name="story_text"
                    placeholder="Tell us about this dish..."
                    value={formData.story_text}
                    onChange={handleChange}
                    style={{ ...inputStyle, minHeight: '100px' }}
                    required
                />

                <label style={labelStyle}>Cultural Origin</label>
                <input
                    type="text"
                    name="culture"
                    placeholder="e.g. Lebanon"
                    value={formData.culture}
                    onChange={handleChange}
                    style={inputStyle}
                    required
                />

                <label style={labelStyle}>Tags (comma separated)</label>
                <input
                    type="text"
                    name="tags"
                    placeholder="vegan, spicy, holiday"
                    value={formData.tags}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <Button type="submit" variant="primary">Share Post</Button>
            </form>
        </div>
    );
};

const labelStyle = {
    fontWeight: 600,
    fontSize: '14px',
    marginBottom: '4px',
    color: 'var(--color-charcoal)'
};

const inputStyle = {
    padding: '12px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid #ddd',
    fontSize: '16px',
    fontFamily: 'var(--font-body)',
    width: '100%'
};

export default CreatePost;
