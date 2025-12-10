import React from 'react';
import '../styles/variables.css';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyle = {
        padding: '12px 24px',
        borderRadius: 'var(--radius-full)',
        border: 'none',
        fontSize: '16px',
        fontWeight: '600',
        transition: 'transform 0.1s ease, opacity 0.2s',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
    };

    const variants = {
        primary: {
            backgroundColor: 'var(--color-burgundy)',
            color: 'var(--color-white)',
        },
        secondary: {
            backgroundColor: 'var(--color-gold)',
            color: 'var(--color-charcoal)',
        },
        outline: {
            backgroundColor: 'transparent',
            border: '2px solid var(--color-indigo)',
            color: 'var(--color-indigo)',
        },
        ghost: {
            backgroundColor: 'transparent',
            color: 'var(--color-charcoal)'
        }
    };

    return (
        <button
            style={{ ...baseStyle, ...variants[variant] }}
            onClick={onClick}
            className={className}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
