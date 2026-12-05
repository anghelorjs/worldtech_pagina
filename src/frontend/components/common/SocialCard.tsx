import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../../hooks/useTheme';

const socials = [
  {
    name: 'Facebook',
    handle: '@Facebook',
    url: 'https://www.facebook.com/profile.php?id=61576156485234',
    color: '#1877F2',
    bg: 'rgba(24,119,242,0.15)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    handle: '@YouTube',
    url: 'https://www.youtube.com/@TechnologicalWorld-b1z',
    color: '#FF0000',
    bg: 'rgba(255,0,0,0.13)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.376.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    handle: '@TikTok',
    url: 'https://www.tiktok.com/@world_tech.0101',
    color: '#69C9D0',
    bg: 'rgba(105,201,208,0.13)',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34l-.01-8.83a8.16 8.16 0 0 0 4.78 1.52V4.55a4.85 4.85 0 0 1-1-.14z" />
      </svg>
    ),
  },
];

const SocialCard: React.FC = () => {
  const { theme } = useTheme();

  return (
    <StyledWrapper theme={theme}>
      <p className="heading">Visítanos en nuestras redes sociales</p>
      <div className="card">
        {socials.map((s) => (
          <a
            key={s.name}
            className="social-item"
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            style={{ '--accent': s.color, '--bg': s.bg } as React.CSSProperties}
          >
            <span className="tooltip">{s.handle}</span>
            <div className="icon-circle">
              <span className="icon-svg" style={{ color: s.color }}>{s.icon}</span>
            </div>
          </a>
        ))}
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div<{ theme: string }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;

  .heading {
    font-family: 'DM Sans', sans-serif;
    font-size: 1.2rem;
    font-weight: 500;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: ${props => props.theme === 'dark' ? 'rgba(160, 200, 230, 0.55)' : 'rgba(60, 80, 100, 0.5)'};
    margin-top: -30px;
    margin-bottom: 25px;
  }

  .card {
    display: flex;
    align-items: center;
    justify-content: space-around;
    gap: 10px;
    width: min(100%, 380px);
    height: 90px;
    background: ${props => props.theme === 'dark' ? '#0a1020' : '#D7E9F0'};
    border: 1px solid ${props => props.theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'};
    border-radius: 50px;
    padding-inline: 20px;
    box-shadow: ${props => props.theme === 'dark' ? 'none' : '0 4px 20px rgba(0,0,0,0.05)'};

    @media (max-width: 640px) {
      width: 100%;
      max-width: 380px;
      height: 76px;
      padding-inline: 14px;
      gap: 6px;
    }
  }

  .card:hover .social-item:not(:hover) {
    filter: blur(2px);
    transform: scale(0.82);
    opacity: 0.5;
  }

  .social-item {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    transition: transform 0.3s cubic-bezier(.22,.68,0,1.3), filter 0.3s ease, opacity 0.3s ease;
  }

  .social-item:hover {
    transform: translateY(-6px) scale(1.12);
    z-index: 10;
  }

  .social-item:hover .tooltip {
    opacity: 1;
    transform: translateX(-50%) translateY(-4px);
  }

  .social-item:hover .icon-circle {
    background: var(--bg);
    border-color: var(--accent);
    box-shadow: 0 0 16px 3px var(--bg), 0 0 6px 1px var(--accent);
  }

  .icon-circle {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: ${props => props.theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'};
    border: 1.5px solid ${props => props.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;

    @media (max-width: 640px) {
      width: 42px;
      height: 42px;
    }
  }

  .icon-svg {
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease;

    svg {
      width: 26px;
      height: 26px;

      @media (max-width: 640px) {
        width: 20px;
        height: 20px;
      }
    }
  }

  .tooltip {
    position: absolute;
    bottom: calc(100% + 10px);
    left: 50%;
    transform: translateX(-50%) translateY(4px);
    background: ${props => props.theme === 'dark' ? '#111827' : '#ffffff'};
    border: 1px solid ${props => props.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
    color: ${props => props.theme === 'dark' ? 'rgba(200,220,255,0.9)' : 'rgba(0,0,0,0.7)'};
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    white-space: nowrap;
    padding: 4px 10px;
    border-radius: 6px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s ease, transform 0.2s ease;
    box-shadow: ${props => props.theme === 'dark' ? 'none' : '0 2px 8px rgba(0,0,0,0.1)'};

    &::after {
      content: '';
      position: absolute;
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
      border: 5px solid transparent;
      border-top-color: ${props => props.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'};
    }
  }
`;

export default SocialCard;