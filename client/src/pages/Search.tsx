import React, { useState } from 'react';
import FeedCard from '../components/FeedCard';

const Search = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query) return;

        try {
            // Since I haven't implemented a dedicated search endpoint that accepts query params in the strict sense 
            // (I only have /api/posts), I will filter client side for this MVP or implement the search logic. 
            // Let's filter client side for MVP simplicity to avoid context switching back to backend.
            const response = await fetch('http://localhost:5001/api/posts');
            const data = await response.json();

            const filtered = data.filter(post =>
                post.story_text.toLowerCase().includes(query.toLowerCase()) ||
                post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
                post.culture.toLowerCase().includes(query.toLowerCase())
            );

            setResults(filtered);
            setSearched(true);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container">
            <h1>Discover</h1>
            <form onSubmit={handleSearch} style={{ marginTop: '16px', marginBottom: '24px' }}>
                <input
                    type="text"
                    placeholder="Search recipes, cultures, tags..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: 'var(--radius-full)',
                        border: '1px solid #ddd',
                        fontSize: '16px',
                        fontFamily: 'var(--font-body)',
                        boxShadow: 'var(--shadow-sm)'
                    }}
                />
            </form>

            <div className="results">
                {searched && results.length === 0 && <p style={{ textAlign: 'center', color: '#666' }}>No results found.</p>}
                {results.map(post => (
                    <FeedCard key={post._id} post={post} />
                ))}
            </div>

            {!searched && (
                <div style={{ marginTop: '40px' }}>
                    <h3 style={{ marginBottom: '16px' }}>Trending Tags</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {['Vegan', 'Italian', 'Spicy', 'Dessert', 'Quick', 'Tradition'].map(tag => (
                            <span key={tag} style={{
                                background: '#eee',
                                padding: '8px 16px',
                                borderRadius: '20px',
                                fontSize: '14px',
                                color: 'var(--color-charcoal)'
                            }}>
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Search;
