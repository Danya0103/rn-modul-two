import React from 'react';

function Header({ text, color }) {
    return (
        <h1 style={{ color: color }}>
            {text}
        </h1>
    );
}

export default Header;