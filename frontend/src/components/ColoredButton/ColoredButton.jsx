import { useState, useEffect } from 'react';
import './coloredbutton.css';

// Size options: small, medium, large
// Color options: cyan, yellow, pink, navy, red, green

const ColoredButton = ({ text, onClick, color, size, className }) => {
    return (
        <button className={`colored-button ${color} ${size} ${className}`} onClick={onClick}>
            {text}
        </button>
    );
}

export default ColoredButton;