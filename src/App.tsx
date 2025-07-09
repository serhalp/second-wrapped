import React, { useState, useEffect, useRef } from 'react';
import { Share2, MousePointer, Clock, Zap, Globe, Eye } from 'lucide-react';

interface SecondStats {
  cursorDistance: number;
  cursorMoves: number;
  clicks: number;
  scrolls: number;
  keyPresses: number;
  timeOnPage: number;
  browserType: string;
  screenResolution: string;
  timestamp: string;
  dayOfWeek: string;
}

function App() {
  const [isTracking, setIsTracking] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState<SecondStats>({
    cursorDistance: 0,
    cursorMoves: 0,
    clicks: 0,
    scrolls: 0,
    keyPresses: 0,
    timeOnPage: 1000,
    browserType: navigator.userAgent.includes('Chrome') ? 'Chrome' : 'Other',
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    timestamp: new Date().toLocaleTimeString(),
    dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'long' })
  });

  const lastMousePos = useRef({ x: 0, y: 0 });
  const trackingData = useRef<SecondStats>(stats);

  useEffect(() => {
    const startTime = Date.now();
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!isTracking) return;
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - lastMousePos.current.x, 2) + 
        Math.pow(e.clientY - lastMousePos.current.y, 2)
      );
      
      trackingData.current.cursorDistance += distance;
      trackingData.current.cursorMoves++;
      
      lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleClick = () => {
      if (!isTracking) return;
      trackingData.current.clicks++;
    };

    const handleScroll = () => {
      if (!isTracking) return;
      trackingData.current.scrolls++;
    };

    const handleKeyPress = () => {
      if (!isTracking) return;
      trackingData.current.keyPresses++;
    };

    // Set initial mouse position
    const handleInitialMove = (e: MouseEvent) => {
      lastMousePos.current = { x: e.clientX, y: e.clientY };
      document.removeEventListener('mousemove', handleInitialMove);
    };

    document.addEventListener('mousemove', handleInitialMove);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);
    document.addEventListener('scroll', handleScroll);
    document.addEventListener('keydown', handleKeyPress);

    // Stop tracking after exactly 1 second
    const timer = setTimeout(() => {
      setIsTracking(false);
      setStats(trackingData.current);
      
      // Start the slideshow after a brief pause
      setTimeout(() => {
        setCurrentSlide(1);
      }, 500);
    }, 1000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      document.removeEventListener('scroll', handleScroll);
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [isTracking]);

  const nextSlide = () => {
    setCurrentSlide(prev => prev + 1);
  };

  const shareResults = () => {
    const text = `My Second Wrapped: I moved my cursor ${Math.round(stats.cursorDistance)} pixels and made ${stats.cursorMoves} mouse movements in just one second! 🎉`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Second Wrapped',
        text: text,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };

  const slides = [
    // Loading slide
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-8"></div>
        <h1 className="text-4xl font-bold mb-4">Analyzing Your Second...</h1>
        <p className="text-xl opacity-80">Please wait while we crunch the numbers</p>
      </div>
    </div>,

    // Welcome slide
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 text-white p-8">
      <div className="text-center max-w-2xl">
        <h1 className="text-6xl font-bold mb-8 animate-pulse">Your Second Wrapped</h1>
        <p className="text-2xl mb-8 opacity-90">
          The most comprehensive analysis of your last second on the internet
        </p>
        <button 
          onClick={nextSlide}
          className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-opacity-90 transition-all transform hover:scale-105"
        >
          Let's See What Happened
        </button>
      </div>
    </div>,

    // Cursor movement slide
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-500 via-red-500 to-orange-500 text-white p-8">
      <div className="text-center max-w-2xl">
        <MousePointer className="w-20 h-20 mx-auto mb-8 animate-bounce" />
        <h2 className="text-5xl font-bold mb-8">Your Cursor Traveled</h2>
        <div className="text-8xl font-bold mb-4 animate-pulse">
          {Math.round(stats.cursorDistance)}
        </div>
        <p className="text-2xl mb-8">pixels in just one second!</p>
        <p className="text-lg opacity-80">
          That's roughly {(stats.cursorDistance / 1000).toFixed(2)} meters of pure digital exploration
        </p>
        <button 
          onClick={nextSlide}
          className="mt-8 bg-white text-red-500 px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all"
        >
          More Stats →
        </button>
      </div>
    </div>,

    // Mouse movements slide
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 text-white p-8">
      <div className="text-center max-w-2xl">
        <Zap className="w-20 h-20 mx-auto mb-8 animate-pulse" />
        <h2 className="text-5xl font-bold mb-8">Movement Intensity</h2>
        <div className="text-8xl font-bold mb-4 text-yellow-300">
          {stats.cursorMoves}
        </div>
        <p className="text-2xl mb-8">distinct mouse movements</p>
        <p className="text-lg opacity-80 mb-4">
          Your cursor moved {stats.cursorMoves} times in one second
        </p>
        <p className="text-lg opacity-80">
          That's {(stats.cursorMoves / 1).toFixed(1)} movements per second!
        </p>
        <button 
          onClick={nextSlide}
          className="mt-8 bg-white text-blue-500 px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all"
        >
          Keep Going →
        </button>
      </div>
    </div>,

    // Interaction slide
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 text-white p-8">
      <div className="text-center max-w-2xl">
        <Eye className="w-20 h-20 mx-auto mb-8 animate-spin" />
        <h2 className="text-5xl font-bold mb-8">Interaction Report</h2>
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <div className="text-4xl font-bold text-yellow-300">{stats.clicks}</div>
            <p className="text-lg">Clicks</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-yellow-300">{stats.scrolls}</div>
            <p className="text-lg">Scrolls</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-yellow-300">{stats.keyPresses}</div>
            <p className="text-lg">Key Presses</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-yellow-300">1</div>
            <p className="text-lg">Second</p>
          </div>
        </div>
        <p className="text-lg opacity-80">
          Your digital fingerprint in 1000 milliseconds
        </p>
        <button 
          onClick={nextSlide}
          className="mt-8 bg-white text-teal-500 px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all"
        >
          Technical Details →
        </button>
      </div>
    </div>,

    // Technical slide
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 text-white p-8">
      <div className="text-center max-w-2xl">
        <Globe className="w-20 h-20 mx-auto mb-8 animate-pulse" />
        <h2 className="text-5xl font-bold mb-8">Your Setup</h2>
        <div className="space-y-6 mb-8">
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <p className="text-lg font-semibold">Browser: {stats.browserType}</p>
          </div>
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <p className="text-lg font-semibold">Screen: {stats.screenResolution}</p>
          </div>
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <p className="text-lg font-semibold">Time: {stats.timestamp}</p>
          </div>
          <div className="bg-white bg-opacity-10 rounded-lg p-4">
            <p className="text-lg font-semibold">Day: {stats.dayOfWeek}</p>
          </div>
        </div>
        <p className="text-lg opacity-80">
          This historic second happened on {stats.dayOfWeek} at {stats.timestamp}
        </p>
        <button 
          onClick={nextSlide}
          className="mt-8 bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all"
        >
          The Finale →
        </button>
      </div>
    </div>,

    // Share slide
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 text-white p-8">
      <div className="text-center max-w-2xl">
        <Share2 className="w-20 h-20 mx-auto mb-8 animate-bounce" />
        <h2 className="text-5xl font-bold mb-8">Share Your Second</h2>
        <div className="bg-white bg-opacity-10 rounded-lg p-6 mb-8">
          <p className="text-lg mb-4">
            "In just one second, I moved my cursor {Math.round(stats.cursorDistance)} pixels, 
            made {stats.cursorMoves} movements, and clicked {stats.clicks} times!"
          </p>
          <p className="text-sm opacity-80">
            - Generated on {stats.dayOfWeek} at {stats.timestamp}
          </p>
        </div>
        <button 
          onClick={shareResults}
          className="bg-white text-orange-500 px-8 py-4 rounded-full font-bold text-xl hover:bg-opacity-90 transition-all transform hover:scale-105 flex items-center gap-2 mx-auto"
        >
          <Share2 className="w-6 h-6" />
          Share Your Second Wrapped
        </button>
        <p className="text-sm opacity-80 mt-4">
          Because apparently everything needs to be shared these days
        </p>
      </div>
    </div>
  ];

  return (
    <div className="relative overflow-hidden">
      {slides[currentSlide]}
      
      {/* Progress indicator */}
      {currentSlide > 0 && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.slice(1).map((_, index) => (
            <div 
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                index < currentSlide ? 'bg-white' : 'bg-white bg-opacity-30'
              }`}
            />
          ))}
        </div>
      )}

      {/* Auto-advance for first slide */}
      {currentSlide === 0 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-64 h-2 bg-white bg-opacity-30 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full animate-pulse" style={{
              width: isTracking ? '0%' : '100%',
              transition: 'width 1s ease-out'
            }} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;