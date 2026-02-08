const pulseSlow = `
  @keyframes pulse-slow {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.8; }
  }
  .animate-pulse-slow { animation: pulse-slow 6s infinite; }
`;

const glowRed = `
  @keyframes glow-red {
    0%, 100% { text-shadow: 0 0 20px rgba(220,38,38,0.6); }
    50% { text-shadow: 0 0 40px rgba(220,38,38,1); }
  }
  .animate-glow-red { animation: glow-red 4s infinite; }
`;

const pulseFast = `
  @keyframes pulse-fast {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  .animate-pulse-fast { animation: pulse-fast 2s infinite; }
`;

const floatAnimations = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  @keyframes float-delayed {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-30px); }
  }
  .animate-float { animation: float 8s ease-in-out infinite; }
  .animate-float-delayed { animation: float-delayed 10s ease-in-out infinite; }
`;

const spinSlow = `
  @keyframes spin-slow {
    0%, 100% { transform: rotate(0deg); }
    50% { transform: rotate(180deg); }
  }
  .animate-spin-slow { animation: spin-slow 3s linear infinite; }
`;

import { useEffect, useState } from 'react';
import { initData, themeParams } from '@telegram-apps/sdk-react';

interface UserData {
  username?: string;
  firstName?: string;
}

interface ThemeParams {
  bgColor?: string;
  textColor?: string;
}

function App() {
  // Inject animation styles
  useEffect(() => {
    const styleId = 'custom-animations';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.innerHTML = pulseSlow + glowRed + pulseFast + floatAnimations + spinSlow;
      document.head.appendChild(style);
    }
  }, [pulseSlow, glowRed, pulseFast, floatAnimations, spinSlow]);
  // Access the user from initData - initData.user is a Computed signal
  const user = initData.user as UserData | undefined;
  const [timerText, setTimerText] = useState<string>('Calculating...');

  useEffect(() => {
    // Apply theme colors
    const theme = themeParams as unknown as ThemeParams;
    if (theme?.bgColor) document.body.style.background = theme.bgColor;
    if (theme?.textColor) document.body.style.color = theme.textColor;
  }, []);

  // Timer countdown effect
  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      
      // Calculate days until Monday
      const daysUntilMonday = day === 0 ? 1 : day === 1 ? 0 : 8 - day;
      
      // Market opens at 9:30 AM EST on weekdays
      const isWeekday = day >= 1 && day <= 5;
      const isMarketOpen = isWeekday && hours >= 9 && (hours > 9 || minutes >= 30);
      
      if (isMarketOpen) {
        setTimerText('🚀 Market is now OPEN!');
      } else if (isWeekday && hours < 9) {
        const hoursLeft = 9 - hours - (minutes >= 30 ? 0 : 1);
        const minsLeft = minutes >= 30 ? 60 - minutes : 30 - minutes;
        setTimerText(`⏰ ${hoursLeft}h ${minsLeft}m until opening`);
      } else {
        setTimerText(`📅 Opens in ${daysUntilMonday} day${daysUntilMonday > 1 ? 's' : ''}`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const username = user?.username || user?.firstName || 'Mino';

  const handleGlobalClick = () => {
    console.log('Global trading selected');
    // Add your global trading logic here
  };

  const handleOTCClick = () => {
    console.log('OTC trading selected');
    // Add your OTC trading logic here
  };

import React, { useEffect } from 'react';
import { useInitData, useThemeParams } from '@telegram-apps/sdk-react';

function App() {
  const initData = useInitData();
  const theme = useThemeParams();

  const username = initData?.user?.username 
    ? @${initData.user.username} 
    : initData?.user?.firstName || 'Mino';

  useEffect(() => {
    document.body.style.background = theme.bgColor || '#0f0f17';
    document.body.style.color = theme.textColor || '#ffffff';
  }, [theme]);

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.bgColor || '#0f0f17',
      color: theme.textColor || '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Segoe UI, sans-serif',
      textAlign: 'center',
    }}>
      <h1 style={{
        fontSize: '3rem',
        fontWeight: 'bold',
        marginBottom: '10px',
        color: theme.accentTextColor || '#00ff9d',
      }}>
        STOCK TRADER
      </h1>

      <p style={{ fontSize: '1.5rem', marginBottom: '30px' }}>
        Welcome back, {username}
      </p>

      <div style={{
        fontSize: '2rem',
        fontWeight: 'bold',
        color: '#ff4d4d',
        marginBottom: '10px',
      }}>
        Market is CLOSED
      </div>

      <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '40px' }}>
        Come back on Monday at 9:30 AM EST
      </p>

      <div style={{ display: 'flex', gap: '30px', marginBottom: '50px' }}>
        <button style={{
          padding: '18px 50px',
          fontSize: '1.5rem',
          background: '#00c853',
          color: '#fff',
          border: 'none',
          borderRadius: '16px',
          cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(0,200,83,0.4)',
        }}>
          Global
        </button>

        <button style={{
          padding: '18px 50px',
          fontSize: '1.5rem',
          background: '#ff5252',
          color: '#fff',
          border: 'none',
          borderRadius: '16px',
          cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(255,82,82,0.4)',
        }}>
          OTC
        </button>
      </div>

      <div style={{
        fontSize: '4.5rem',
        fontWeight: 'bold',
        color: theme.accentTextColor || '#ffeb3b',
        margin: '20px 0',
      }}>
        00:00:00
      </div>

      <p style={{ fontSize: '1.4rem', opacity: 0.9 }}>
        Next session in
      </p>

      <div style={{
        display: 'flex',
        gap: '60px',
        marginTop: '50px',
        fontSize: '1.3rem',
      }}>
        <div>
          <div style={{ fontSize: '3rem', color: '#00ff9d' }}>0</div>
          WIN
        </div>
        <div>
          <div style={{ fontSize: '3rem', color: '#ff5252' }}>0</div>
          LOSS
        </div>
        <div>
          <div style={{ fontSize: '3rem', color: '#ffeb3b' }}>0%</div>
          RATE
        </div>
      </div>
    </div>
  );
}

export default App;
