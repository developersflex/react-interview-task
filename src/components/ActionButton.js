import React, { useState } from 'react';


export default function ActionButton({
  variant = 'save',
  onClick,
  children,
  style = {},
  type = 'button',
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);

  // Color and icon logic
  let bg, bgHover, bgActive, icon, borderRadius, textColor, iconSize, dividerHeight, fontSize, minWidth, padding;
  borderRadius = 10;
  textColor = '#fff';
  iconSize = 26;
  dividerHeight = 28;
  fontSize = 18;
  minWidth = 120;
  padding = '10px 22px 10px 16px';
  if (variant === 'save') {
    bg = '#6dd400';
    bgHover = '#7ac14d';
    bgActive = '#5bb300';
    icon = (
      <svg width={iconSize} height={iconSize} viewBox="0 0 22 22" fill="none"><path d="M5 12.5L10 17L17 8" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    );
  } else if (variant === 'cancel') {
    bg = '#ff5c5c';
    bgHover = '#ff7b7b';
    bgActive = '#e04a4a';
    icon = (
      <svg width={iconSize} height={iconSize} viewBox="0 0 22 22" fill="none"><path d="M6 6L16 16" stroke="#fff" strokeWidth="2" strokeLinecap="round"/><path d="M16 6L6 16" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
    );
  } else if (variant === 'back') {
    bg = '#1976d2';
    bgHover = '#1565c0';
    bgActive = '#0d47a1';
    icon = (
      <svg width={iconSize} height={iconSize} viewBox="0 0 22 22" fill="none"><path d="M15 6L9 11L15 16" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        background: active ? bgActive : hover ? bgHover : bg,
        color: textColor,
        border: 'none',
        borderRadius,
        padding,
        fontWeight: 400,
        fontSize,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        outline: 'none',
        minWidth,
        justifyContent: 'space-between',
        transition: 'background 0.15s',
        ...style,
      }}
      {...rest}
    >
      <span style={{ flex: 1, textAlign: 'left', fontWeight: 400, fontSize }}>{children}</span>
      <span style={{ borderLeft: '2px solid rgba(255,255,255,0.18)', height: dividerHeight, marginLeft: 12, marginRight: 0, display: 'flex', alignItems: 'center', paddingLeft: 12 }}>
        {icon}
      </span>
    </button>
  );
}
