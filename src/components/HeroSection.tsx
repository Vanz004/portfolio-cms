import { useState } from 'react';
import { useHomeContent } from '../hooks/useContent';
import heroBackground from 'figma:asset/57018079d1947e23e391ee50a8d1bd2cb06eed7a.png';

export function HeroSection() {
  const content = useHomeContent();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section 
      id="home" 
      className="relative h-screen w-full overflow-hidden bg-black"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image Layer - Initially hidden, reveals on hover */}
      <div 
        className="absolute inset-0 transition-all duration-[1200ms] ease-in-out"
        style={{
          opacity: isHovered ? 0.65 : 0,
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        }}
      >
        <img 
          src={heroBackground} 
          alt="" 
          className="w-full h-full object-cover"
          style={{
            filter: 'contrast(1.1) brightness(0.9)',
          }}
        />
      </div>

      {/* Subtle grain/noise overlay for premium feel */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
        }}
      />

      {/* Hero Content - Centered */}
      <div className="relative z-20 h-full flex items-center justify-center px-6">
        <div className="text-center max-w-4xl">
          <h1
          className="hero-name-optima text-white mb-4 text-6xl md:text-8xl uppercase transition-all duration-700"
            style={{
              textShadow: '0 2px 20px rgba(0,0,0,0.3)',
            }}
          >
            {content.heroName}
          </h1>
          
          <div className="w-16 h-px bg-white mx-auto mb-6 opacity-60"></div>
          
          <p 
            className="text-white text-lg md:text-xl opacity-80 font-light tracking-wide"
            style={{
              textShadow: '0 1px 10px rgba(0,0,0,0.4)',
            }}
          >
            {content.heroIntro}
          </p>
        </div>
      </div>
    </section>
  );
}