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

return (
  <div className="min-h-screen bg-gradient-to-br from-[#0b001f] via-[#0f0f17] to-[#000] text-white flex flex-col items-center justify-center gap-12 px-4 py-8 overflow-hidden">
    {/* العنوان مع glow خفيف */}
    <h1 className="text-5xl md:text-7xl font-black tracking-widest text-center drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] animate-pulse-slow">
      STOCK TRADER
    </h1>

    <p className="text-xl md:text-2xl text-gray-300 mb-6 drop-shadow-md">
      Welcome back, {username}
    </p>

    {/* Market Status مع تأثير خفيف */}
    <div className="text-center mb-10">
      <div className="text-4xl md:text-5xl font-extrabold text-red-600 drop-shadow-[0_0_20px_rgba(220,38,38,0.6)] animate-glow-red">
        Market is CLOSED
      </div>
      <p className="text-lg md:text-xl text-gray-400 mt-3">
        Come back on Monday at 9:30 AM EST
      </p>
    </div>

    {/* الأيقونات + الكتابة مع هالات و hover effect */}
    <div className="flex flex-row items-start justify-center gap-10 md:gap-20 w-full max-w-4xl">
      {/* Global */}
      <button
        type="button"
        onClick={handleGlobalClick}
        className="group relative flex flex-col items-center gap-5 w-1/2 max-w-xs transition-all duration-500 hover:scale-110 hover:-translate-y-3 bg-transparent border-0 cursor-pointer p-0"
      >
        <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-3xl bg-gradient-to-br from-gray-900 to-black flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.5)] group-hover:shadow-[0_0_80px_rgba(59,130,246,0.8)] transition-shadow duration-500 border border-blue-600/40">
          <div className="text-7xl md:text-8xl drop-shadow-[0_0_20px_rgba(59,130,246,0.9)] group-hover:drop-shadow-[0_0_40px_rgba(59,130,246,1)] transition-all duration-500">
            🌍
          </div>
        </div>
        <span className="text-2xl md:text-3xl font-bold text-blue-300 group-hover:text-blue-200 drop-shadow-md transition-colors">
          Global
        </span>
        <span className="text-base md:text-lg text-gray-400 text-center group-hover:text-gray-300 transition-colors">
          International markets
        </span>
      </button>

      {/* OTC */}
      <button
        type="button"
        onClick={handleOTCClick}
        className="group relative flex flex-col items-center gap-5 w-1/2 max-w-xs transition-all duration-500 hover:scale-110 hover:-translate-y-3 bg-transparent border-0 cursor-pointer p-0"
      >
        <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-3xl bg-gradient-to-br from-gray-900 to-black flex items-center justify-center shadow-[0_0_40px_rgba(239,68,68,0.5)] group-hover:shadow-[0_0_80px_rgba(239,68,68,0.8)] transition-shadow duration-500 border border-red-600/40">
          <div className="text-7xl md:text-8xl drop-shadow-[0_0_20px_rgba(239,68,68,0.9)] group-hover:drop-shadow-[0_0_40px_rgba(239,68,68,1)] transition-all duration-500">
            💲
          </div>
        </div>
        <span className="text-2xl md:text-3xl font-bold text-red-300 group-hover:text-red-200 drop-shadow-md transition-colors">
          OTC
        </span>
        <span className="text-base md:text-lg text-gray-400 text-center group-hover:text-gray-300 transition-colors">
          Over-the-counter
        </span>
      </button>
    </div>

    {/* الساعة مع هالة قوية */}
    <div className="mt-12 flex flex-col items-center gap-5">
      <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-black via-gray-950 to-gray-900 flex items-center justify-center shadow-[0_0_60px_rgba(234,179,8,0.6)] group-hover:shadow-[0_0_100px_rgba(234,179,8,0.9)] transition-all duration-700 border-4 border-yellow-600/50">
        <div className="text-6xl md:text-8xl font-mono text-yellow-400 drop-shadow-[0_0_30px_rgba(234,179,8,0.9)] animate-pulse-fast">
          {timerText}
        </div>
      </div>
      <span className="text-2xl md:text-3xl font-medium text-yellow-300 drop-shadow-lg">
        Next session in
      </span>
    </div>

    {/* الإحصائيات مع تأثير بسيط */}
    <div className="mt-12 flex justify-center gap-16 md:gap-24 text-center">
      <div className="flex flex-col items-center group">
        <div className="text-5xl md:text-6xl font-black text-green-400 group-hover:text-green-300 transition-colors drop-shadow-lg">
          0
        </div>
        <div className="text-lg font-semibold text-gray-300 mt-2">WIN</div>
      </div>
      <div className="flex flex-col items-center group">
        <div className="text-5xl md:text-6xl font-black text-red-500 group-hover:text-red-400 transition-colors drop-shadow-lg">
          0
        </div>
        <div className="text-lg font-semibold text-gray-300 mt-2">LOSS</div>
      </div>
      <div className="flex flex-col items-center group">
        <div className="text-5xl md:text-6xl font-black text-yellow-400 group-hover:text-yellow-300 transition-colors drop-shadow-lg">
          0%
        </div>
        <div className="text-lg font-semibold text-gray-300 mt-2">RATE</div>
      </div>
    </div>
  </div>
  );
}

export default App;