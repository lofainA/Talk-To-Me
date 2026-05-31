import { useState, useEffect } from 'react';
import './inputfield.css';

const InputField = ({ placeholder, value, onChange, style, className }) => {

    return (
        <div>
            {style == "filled" ? (
                <input
                    className={`input filled-input ${className}`}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            ) : (
                <input
                    className={`input unfilled-input ${className}`}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            )}
        </div>
    );
}

export default InputField;