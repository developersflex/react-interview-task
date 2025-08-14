import { useState } from 'react';
import '../../styles/action-button.scss';

const colorMap = {
    red: {
        background: 'rgba(254, 76, 74, 1)',
        borderLeft: 'rgba(235, 67, 69, 1)',
        hover: 'rgba(240, 50, 50, 1)',
        disabled: 'rgba(254, 76, 74, 0.4)'
    },
    green: {
        background: 'rgba(113, 207, 72, 1)',
        borderLeft: 'rgba(104, 193, 66, 1)',
        hover: 'rgba(90, 180, 60, 1)',
        disabled: 'rgba(113, 207, 72, 0.4)'
    },
    blue: {
        background: 'rgba(18, 100, 163, 1)',
        borderLeft: 'rgba(15, 92, 151, 1)',
        hover: 'rgba(10, 80, 140, 1)',
        disabled: 'rgba(18, 100, 163, 0.4)'
    },
};

function ActionButton({ name, icon, color, onClick, type, disabled }) {
    const { background, borderLeft, hover, disabled: disabledColor } = colorMap[color] || colorMap.blue;

    const [isHovered, setIsHovered] = useState(false);

    const backgroundColor = disabled
        ? disabledColor
        : (isHovered ? hover : background);

    return (
        <button
            className="action-button"
            style={{
                backgroundColor: backgroundColor,
                cursor: disabled ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
            type={type}
            disabled={disabled}
        >
            <span className="action-button__name">{name}</span>
            <span className="action-button__icon" style={{ borderLeft: `1px solid ${borderLeft}` }}>
                <i className={icon}></i>
            </span>
        </button>
    );
}

export default ActionButton;