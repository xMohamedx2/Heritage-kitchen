import React from 'react';
import { Home, PlusSquare, User, Search } from 'lucide-react'; // Ensure lucide-react is installed
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    // Helper to determine active state
    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="glass-nav" style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '80px', // Increased height for premium feel
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            zIndex: 1000,
            paddingBottom: 'env(safe-area-inset-bottom)',
            borderTopLeftRadius: '24px', // Modern touch
            borderTopRightRadius: '24px',
            boxShadow: '0 -4px 20px rgba(0,0,0,0.05)'
        }}>
            <Link to="/" style={{
                color: isActive('/') ? 'var(--color-charcoal)' : '#9ca3af',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s ease'
            }}>
                <Home size={isActive('/') ? 26 : 24} strokeWidth={isActive('/') ? 2.5 : 2} />
                <span style={{
                    fontSize: '10px',
                    fontWeight: isActive('/') ? 600 : 400,
                    fontFamily: 'var(--font-body)'
                }}>Home</span>
            </Link>

            <Link to="/search" style={{
                color: isActive('/search') ? 'var(--color-charcoal)' : '#9ca3af',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s ease'
            }}>
                <Search size={isActive('/search') ? 26 : 24} strokeWidth={isActive('/search') ? 2.5 : 2} />
                <span style={{
                    fontSize: '10px',
                    fontWeight: isActive('/search') ? 600 : 400,
                    fontFamily: 'var(--font-body)'
                }}>Search</span>
            </Link>

            {/* Floating Action Button (FAB) for Post */}
            <Link to="/create" style={{
                position: 'relative',
                top: '-20px' // Floating effect
            }}>
                <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'var(--gradient-brand)', // Burgundy to Indigo gradient
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 16px rgba(155, 34, 38, 0.3)',
                    color: 'white',
                    transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                    onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                    onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <PlusSquare size={28} strokeWidth={2.5} />
                </div>
            </Link>

            <Link to="/profile" style={{
                color: isActive('/profile') ? 'var(--color-charcoal)' : '#9ca3af',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.3s ease'
            }}>
                <User size={isActive('/profile') ? 26 : 24} strokeWidth={isActive('/profile') ? 2.5 : 2} />
                <span style={{
                    fontSize: '10px',
                    fontWeight: isActive('/profile') ? 600 : 400,
                    fontFamily: 'var(--font-body)'
                }}>Profile</span>
            </Link>
        </nav>
    );
};

export default Navbar;
