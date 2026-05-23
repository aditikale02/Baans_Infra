import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";

// Add a simple hook for scroll progress based on element bounds
const useScrollProgress = (ref: React.RefObject<HTMLElement>) => {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Total scrollable distance inside this wrapper
      const total = el.offsetHeight - window.innerHeight;
      // Distance we have scrolled into the element
      const scrolled = -rect.top;
      // Clamp between 0 and 1
      setProgress(Math.max(0, Math.min(1, scrolled / total)));
    };
    
    window.addEventListener("scroll", onScroll, { passive: true });
    // Trigger once on mount
    onScroll();
    
    return () => window.removeEventListener("scroll", onScroll);
  }, [ref]);
  
  return progress;
};

// SVG Components for modularity
const BambooStalks = () => {
  // Generate a few random paths for bamboo stalks to make it feel organic
  const generateBambooPath = (xOffset: number, curveFactor: number) => {
    let path = `M ${xOffset} 1000 `;
    let currentX = xOffset;
    for (let y = 900; y >= -100; y -= 100) {
      currentX += (Math.random() - 0.5) * curveFactor;
      path += `Q ${currentX + 10} ${y + 50}, ${currentX} ${y} `;
    }
    return path;
  };

  const stalks = Array.from({ length: 25 }).map((_, i) => ({
    id: i,
    xOffset: 5 + (i * 90 / 24) + Math.random() * 5, // Spread across width (vw-like percentages)
    curveFactor: Math.random() * 15 + 5,
    width: 2 + Math.random() * 8,
    opacity: 0.3 + Math.random() * 0.7,
    layer: Math.floor(Math.random() * 3), // 0: fore, 1: mid, 2: far
    delay: Math.random() * -10, // For animation stagger
  }));

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 1000">
        {stalks.map((stalk) => {
          // Adjust styling based on depth layer
          const strokeColor = stalk.layer === 0 ? "#112211" : stalk.layer === 1 ? "#1b381b" : "#244c24";
          
          return (
            <motion.path
              key={stalk.id}
              d={generateBambooPath(stalk.xOffset, stalk.curveFactor)}
              fill="none"
              stroke={strokeColor}
              strokeWidth={stalk.width}
              strokeLinecap="round"
              initial={{ x: 0 }}
              animate={{ 
                x: [0, 2, -2, 0],
                rotate: [0, 0.5, -0.5, 0]
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: stalk.delay,
              }}
              style={{
                opacity: stalk.opacity,
                transformOrigin: "bottom center"
              }}
            />
          );
        })}
      </svg>
    </div>
  );
};

const FloatingParticles = () => {
  const particles = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 100 + Math.random() * 20,
    size: Math.random() * 3 + 1,
    duration: 5 + Math.random() * 8,
    delay: Math.random() * -15,
  }));

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#c8a96e]"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            filter: "blur(1px)",
            opacity: 0.4
          }}
          animate={{
            y: ["100vh", "-10vh"],
            x: [`${p.x}%`, `${p.x + (Math.random() * 10 - 5)}%`],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
};

const Fireflies = () => {
  const fireflies = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: 3 + Math.random() * 4,
    delay: Math.random() * -5,
  }));

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      {fireflies.map((f) => (
        <motion.div
          key={f.id}
          className="absolute rounded-full bg-[#e8c98e]"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: f.size,
            height: f.size,
            boxShadow: `0 0 ${f.size * 3}px ${f.size}px rgba(232, 201, 142, 0.4)`,
          }}
          animate={{
            opacity: [0.1, 0.8, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: f.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: f.delay
          }}
        />
      ))}
    </div>
  );
};

const MinimalistFigures = ({ progress }: { progress: number }) => {
  // We want to fade these in between 15% and 30%
  // And hold them until about 50%, then fade out
  
  // Custom interpolate function for this specific component
  const getOpacity = (startFadeIn: number, endFadeIn: number, startFadeOut: number, endFadeOut: number) => {
    if (progress < startFadeIn) return 0;
    if (progress > endFadeOut) return 0;
    if (progress >= startFadeIn && progress <= endFadeIn) {
      return (progress - startFadeIn) / (endFadeIn - startFadeIn);
    }
    if (progress > endFadeIn && progress < startFadeOut) {
      return 1;
    }
    if (progress >= startFadeOut && progress <= endFadeOut) {
      return 1 - ((progress - startFadeOut) / (endFadeOut - startFadeOut));
    }
    return 0;
  };

  const figures = [
    { id: 1, path: "M50,20 C50,15 55,15 55,20 C55,25 50,25 50,20 M52,25 L52,60 M52,35 L30,50 M52,35 L70,30 M52,60 L40,90 M52,60 L65,90", x: 20, y: 70, scale: 0.8, fadeIn: 0.16 },
    { id: 2, path: "M50,30 C50,25 55,25 55,30 C55,35 50,35 50,30 M52,35 L52,70 M52,45 L35,60 M52,45 L70,40 M52,70 L35,95 M52,70 L60,95", x: 60, y: 65, scale: 0.7, fadeIn: 0.19 },
    { id: 3, path: "M50,15 C50,10 55,10 55,15 C55,20 50,20 50,15 M52,20 L52,55 M52,30 L20,30 M52,30 L80,25 M52,55 L40,85 M52,55 L65,85", x: 40, y: 75, scale: 0.9, fadeIn: 0.22 },
  ];

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
      {figures.map(fig => {
        const opacity = getOpacity(fig.fadeIn, fig.fadeIn + 0.05, 0.45, 0.50);
        return (
          <div 
            key={fig.id} 
            className="absolute"
            style={{ 
              left: `${fig.x}%`, 
              top: `${fig.y}%`,
              transform: `scale(${fig.scale})`,
              opacity 
            }}
          >
            <svg width="100" height="100" viewBox="0 0 100 100">
              <path 
                d={fig.path} 
                fill="none" 
                stroke="#fff8e7" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

const SketchLines = ({ progress }: { progress: number }) => {
  // Scene 3 (30% - 50%)
  
  // Calculate drawing progress (0 to 1) between 30% and 45%
  const drawProgress = Math.max(0, Math.min(1, (progress - 0.3) / 0.15));
  
  // Opacity: fade in around 30%, fade out after 60%
  const getOpacity = () => {
    if (progress < 0.28) return 0;
    if (progress > 0.65) return 0;
    if (progress >= 0.28 && progress <= 0.32) return (progress - 0.28) / 0.04;
    if (progress >= 0.55 && progress <= 0.65) return 1 - ((progress - 0.55) / 0.1);
    return 1;
  };
  
  const opacity = getOpacity();

  return (
    <div 
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
      style={{ opacity }}
    >
      <svg className="w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1000 1000">
        {/* Grid lines */}
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={`grid-${i}`} opacity="0.3">
            <line x1={i * 100} y1="0" x2={i * 100} y2="1000" stroke="#fff8e7" strokeWidth="1" strokeDasharray="5,5" />
            <line x1="0" y1={i * 100} x2="1000" y2={i * 100} stroke="#fff8e7" strokeWidth="1" strokeDasharray="5,5" />
          </g>
        ))}
        
        {/* Architectural shapes that "draw" on */}
        <g stroke="#fff8e7" strokeWidth="2" fill="none" opacity="0.8">
          <path 
            d="M 200 800 L 400 300 L 600 300 L 800 800 Z" 
            strokeDasharray="2500" 
            strokeDashoffset={2500 * (1 - drawProgress)}
          />
          <path 
            d="M 300 800 L 500 400 L 700 800" 
            strokeDasharray="2000" 
            strokeDashoffset={2000 * (1 - drawProgress)}
          />
          
          {/* Structural nodes */}
          <circle cx="400" cy="300" r="10" strokeDasharray="100" strokeDashoffset={100 * (1 - drawProgress)} />
          <circle cx="600" cy="300" r="10" strokeDasharray="100" strokeDashoffset={100 * (1 - drawProgress)} />
          <circle cx="500" cy="400" r="10" strokeDasharray="100" strokeDashoffset={100 * (1 - drawProgress)} />
        </g>
        
        {/* Dimension lines and text */}
        <g opacity={drawProgress > 0.8 ? (drawProgress - 0.8) / 0.2 : 0} fill="#fff8e7" fontFamily="Inter, sans-serif" fontSize="14">
          <line x1="200" y1="820" x2="800" y2="820" stroke="#fff8e7" strokeWidth="1" />
          <line x1="200" y1="810" x2="200" y2="830" stroke="#fff8e7" strokeWidth="1" />
          <line x1="800" y1="810" x2="800" y2="830" stroke="#fff8e7" strokeWidth="1" />
          <text x="500" y="845" textAnchor="middle">12.4m SPAN</text>
          
          <text x="420" y="290">STRUCTURAL NODE</text>
          <line x1="410" y1="295" x2="450" y2="280" stroke="#fff8e7" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

const WovenStructure = ({ progress }: { progress: number }) => {
  // Scene 4 (50% - 65%) to Scene 6 (80% - 100%)
  
  // Formation progress (0 to 1) from 50% to 70%
  const formationProgress = Math.max(0, Math.min(1, (progress - 0.5) / 0.2));
  
  // Scale expansion for final reveal (75% to 90%)
  const expandProgress = Math.max(0, Math.min(1, (progress - 0.75) / 0.15));
  const scale = 1 + (expandProgress * 3); // Expands to fill screen
  
  // Opacity: fades in at 50%, stays until end
  const opacity = progress < 0.45 ? 0 : progress < 0.55 ? (progress - 0.45) / 0.1 : 1;

  // Render a lattice of bamboo poles using CSS 3D transforms
  const poles = Array.from({ length: 20 }).map((_, i) => {
    const isHorizontal = i % 2 === 0;
    const offset = (Math.floor(i / 2) - 5) * 40; // Spacing
    
    // Animation stagger based on distance from center
    const distFromCenter = Math.abs(Math.floor(i / 2) - 5);
    const staggerDelay = distFromCenter * 0.1;
    
    // Calculate local progress for this pole
    const localProgress = Math.max(0, Math.min(1, (formationProgress - staggerDelay) * 1.5));
    
    return {
      id: i,
      isHorizontal,
      offset,
      localProgress,
      zIndex: isHorizontal ? (i % 4 === 0 ? 10 : 30) : 20, // Create weave effect
    };
  });

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 perspective-1000"
      style={{ opacity }}
    >
      <div 
        className="relative w-[600px] h-[600px]"
        style={{ 
          transform: `scale(${scale}) rotateX(10deg) rotateY(-5deg)`,
          transformStyle: "preserve-3d" 
        }}
      >
        {poles.map(pole => {
          // If not started forming yet, hide completely
          if (pole.localProgress === 0) return null;
          
          return (
            <div
              key={pole.id}
              className="absolute bg-gradient-to-b from-[#e8c98e] via-[#c8a96e] to-[#a0824e] rounded-full"
              style={{
                zIndex: pole.zIndex,
                // Horizontal poles
                ...(pole.isHorizontal ? {
                  top: `calc(50% + ${pole.offset}px)`,
                  left: "0",
                  width: `${pole.localProgress * 100}%`,
                  height: "8px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                  transform: `translateZ(${pole.zIndex}px)`
                } : {
                // Vertical/Diagonal poles
                  left: `calc(50% + ${pole.offset}px)`,
                  top: "0",
                  height: `${pole.localProgress * 100}%`,
                  width: "8px",
                  boxShadow: "2px 0 6px rgba(0,0,0,0.3)",
                  transform: `rotate(15deg) translateZ(${pole.zIndex}px)`
                })
              }}
            >
              {/* Bamboo nodes (lines across the pole) */}
              <div className="absolute inset-0 opacity-30" style={{ 
                backgroundImage: pole.isHorizontal ? 
                  "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(0,0,0,0.8) 40px, rgba(0,0,0,0.8) 42px)" :
                  "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(0,0,0,0.8) 40px, rgba(0,0,0,0.8) 42px)"
              }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useScrollProgress(containerRef);
  
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Derived values for the scene transitions
  
  // Scene 1: Background gradient and initial elements
  const isScene1 = scrollProgress < 0.2;
  
  // Scene 5: Grayscale filter (0 to 1 grayscale initially, transitioning back to 0 between 65% and 80%)
  const getGrayscale = () => {
    if (scrollProgress < 0.6) return 0.8;
    if (scrollProgress >= 0.6 && scrollProgress <= 0.75) {
      return 0.8 - ((scrollProgress - 0.6) / 0.15) * 0.8;
    }
    return 0;
  };
  
  // Scene 5: Golden warm overlay
  const getWarmthOpacity = () => {
    if (scrollProgress < 0.6) return 0;
    if (scrollProgress >= 0.6 && scrollProgress <= 0.8) {
      return (scrollProgress - 0.6) / 0.2 * 0.4; // Max 40% opacity
    }
    return 0.4;
  };

  // Helper for text taglines fading in and out
  const getTextOpacity = (startIn: number, endIn: number, startOut: number, endOut: number) => {
    if (scrollProgress < startIn) return 0;
    if (scrollProgress > endOut) return 0;
    if (scrollProgress >= startIn && scrollProgress <= endIn) return (scrollProgress - startIn) / (endIn - startIn);
    if (scrollProgress > endIn && scrollProgress < startOut) return 1;
    if (scrollProgress >= startOut && scrollProgress <= endOut) return 1 - ((scrollProgress - startOut) / (endOut - startOut));
    return 0;
  };

  return (
    <div className="bg-[#050a06] text-[#f2f0e6] min-h-screen font-sans selection:bg-[#c8a96e] selection:text-[#0a1a0a]">
      
      {/* Sound Toggle */}
      <button 
        className="fixed top-8 right-8 z-50 p-3 rounded-full border border-[#c8a96e]/30 bg-background/50 backdrop-blur-sm text-[#c8a96e] hover:bg-[#c8a96e]/10 transition-colors"
        onClick={() => setSoundEnabled(!soundEnabled)}
        aria-label="Toggle Sound"
        data-testid="button-sound-toggle"
      >
        {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      {/* 600vh Scroll Container */}
      <div ref={containerRef} className="h-[600vh] w-full relative" data-testid="container-hero-scroll">
        
        {/* Sticky viewport for Hero sequence */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          
          {/* Main background gradient and filter container */}
          <div 
            className="absolute inset-0 transition-all duration-100 ease-linear"
            style={{ 
              filter: `grayscale(${getGrayscale()})`,
              background: `linear-gradient(to top, #0a1a0a, #1a3520, #2d5a3d)`
            }}
          >
            {/* God rays */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none mix-blend-overlay"
                 style={{ background: 'radial-gradient(ellipse at 50% -20%, #c8a96e 0%, transparent 60%)' }} />
                 
            {/* Fog at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#0a1a0a] to-transparent z-10" />
            
            {/* Visual Layers */}
            <BambooStalks />
            <FloatingParticles />
            <Fireflies />
            
            <MinimalistFigures progress={scrollProgress} />
            <SketchLines progress={scrollProgress} />
            <WovenStructure progress={scrollProgress} />
            
            {/* Warm overlay sweeps in at Scene 5 */}
            <div 
              className="absolute inset-0 bg-[#c8a96e] pointer-events-none mix-blend-overlay z-40 transition-opacity duration-100"
              style={{ opacity: getWarmthOpacity() }}
            />
          </div>

          {/* Typography Overlays */}
          <div className="absolute inset-0 pointer-events-none z-50 flex flex-col justify-center items-center">
            
            {/* Top left brand name, fades out slightly after scene 1 */}
            <div 
              className="absolute top-8 left-8 font-serif tracking-[0.4em] text-sm opacity-60"
              style={{ opacity: Math.max(0.2, 1 - scrollProgress * 5) }}
            >
              BAANS INFRA
            </div>

            {/* SCENE 1 Text */}
            <div 
              className="absolute inset-0 flex items-center justify-center px-4 text-center"
              style={{ opacity: getTextOpacity(0, 0.05, 0.12, 0.15), transform: `translateY(${(scrollProgress) * -50}px)` }}
            >
              <h2 className="font-serif italic text-4xl md:text-5xl lg:text-6xl font-light text-[#f2f0e6]">
                Every structure begins with nature.
              </h2>
            </div>

            {/* SCENE 2 Text */}
            <div 
              className="absolute inset-0 flex items-center justify-center px-4 text-center"
              style={{ opacity: getTextOpacity(0.18, 0.22, 0.28, 0.32), transform: `translateY(${(scrollProgress - 0.2) * -50}px)` }}
            >
              <h2 className="font-serif italic text-3xl md:text-4xl lg:text-5xl font-light text-[#e8c98e]">
                Craftsmanship has a face.
              </h2>
            </div>

            {/* SCENE 3 Text */}
            <div 
              className="absolute inset-0 flex flex-col justify-end items-center pb-32 px-4 text-center"
              style={{ opacity: getTextOpacity(0.35, 0.40, 0.48, 0.52) }}
            >
              <h2 className="font-serif italic text-3xl md:text-4xl font-light text-[#fff8e7]">
                Architecture dreams in pencil first.
              </h2>
            </div>

            {/* SCENE 4 Text */}
            <div 
              className="absolute inset-0 flex flex-col justify-end items-center pb-32 px-4 text-center"
              style={{ opacity: getTextOpacity(0.52, 0.56, 0.62, 0.66) }}
            >
              <h2 className="font-serif italic text-3xl md:text-4xl font-light text-[#c8a96e]">
                Structure emerges from the weave.
              </h2>
            </div>

            {/* SCENE 5 Text */}
            <div 
              className="absolute inset-0 flex flex-col justify-end items-center pb-32 px-4 text-center"
              style={{ opacity: getTextOpacity(0.68, 0.72, 0.78, 0.82) }}
            >
              <h2 className="font-serif italic text-3xl md:text-4xl font-light text-[#f2f0e6]">
                When bamboo becomes shelter, life returns.
              </h2>
            </div>

            {/* SCENE 6 - FINAL REVEAL */}
            <div 
              className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-auto"
              style={{ 
                opacity: getTextOpacity(0.85, 0.90, 1, 1),
                visibility: scrollProgress > 0.8 ? 'visible' : 'hidden'
              }}
            >
              <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] font-light tracking-tight text-[#f2f0e6] mb-6 drop-shadow-xl">
                BAANS INFRA
              </h1>
              <p className="font-sans text-xl md:text-2xl font-light tracking-widest text-[#c8a96e] uppercase mb-16">
                Bamboo Architecture for the Ages
              </p>
              
              <button 
                onClick={() => {
                  window.scrollTo({
                    top: (containerRef.current?.offsetHeight || 0),
                    behavior: 'smooth'
                  });
                }}
                className="group flex items-center gap-4 px-8 py-4 bg-[#c8a96e]/10 border border-[#c8a96e]/30 backdrop-blur-sm rounded-full text-[#f2f0e6] hover:bg-[#c8a96e] hover:text-[#0a1a0a] hover:border-[#c8a96e] transition-all duration-500 ease-out"
                data-testid="button-discover-work"
              >
                <span className="text-sm font-medium tracking-widest uppercase">Discover Our Work</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>

          </div>
          
          {/* Scroll Indicator */}
          <div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-50 pointer-events-none transition-opacity duration-500"
            style={{ opacity: scrollProgress > 0.9 ? 0 : 0.5 }}
          >
            <span className="text-[10px] uppercase tracking-widest font-mono">Scroll</span>
            <div className="w-[1px] h-12 bg-white/30 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-full bg-white animate-scroll-indicator" />
            </div>
          </div>

        </div>
      </div>

      {/* BELOW THE FOLD SECTION */}
      <section className="relative z-10 bg-[#0a1a0a] min-h-screen py-32 px-6 md:px-16 lg:px-32">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
            <div>
              <h3 className="font-serif text-5xl md:text-6xl text-[#f2f0e6] font-light italic mb-8">
                Grown, not manufactured.
              </h3>
              <div className="space-y-6 text-[#f2f0e6]/70 font-sans text-lg font-light leading-relaxed max-w-xl">
                <p>
                  We believe that the future of architecture lies in its past. Bamboo is a miracle of engineering—stronger than steel by weight, flexible enough to withstand earthquakes, and capable of regenerating itself in mere months.
                </p>
                <p>
                  At Baans Infra, we do not force nature into rigid, synthetic molds. We listen to the material, bending it into breathtaking organic forms that breathe, live, and inspire awe.
                </p>
              </div>
            </div>
            
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-[#c8a96e]/10 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-700" />
              {/* Fallback pattern for when images aren't loaded */}
              <div className="w-full h-full bg-[#112211] flex items-center justify-center">
                <div className="w-full h-full opacity-20" style={{ backgroundImage: "repeating-linear-gradient(45deg, #1b381b 0, #1b381b 2px, transparent 2px, transparent 10px)" }} />
              </div>
              <img 
                src="https://images.unsplash.com/photo-1623910271101-7d1c68e99b0c?q=80&w=2070&auto=format&fit=crop" 
                alt="Architectural bamboo structure"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100"
              />
            </div>
          </div>

          <div className="border-t border-[#c8a96e]/20 pt-32 mb-40">
            <h3 className="text-sm font-sans tracking-[0.3em] text-[#c8a96e] uppercase mb-16">Our Philosophy</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
              {[
                { title: "Honest Materials", desc: "Sourced sustainably, treated naturally, assembled with respect. We leave the node intact." },
                { title: "Parametric Craft", desc: "Combining computational design algorithms with generational hand-weaving techniques." },
                { title: "Living Spaces", desc: "Structures that breathe. Designs that age gracefully. Architecture that returns to earth." }
              ].map((item, idx) => (
                <div key={idx} className="group cursor-default">
                  <div className="text-[#c8a96e] font-serif text-3xl italic mb-6 opacity-50 group-hover:opacity-100 transition-opacity">0{idx + 1}</div>
                  <h4 className="text-2xl font-serif text-[#f2f0e6] mb-4">{item.title}</h4>
                  <p className="text-[#f2f0e6]/60 font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#112211] rounded-3xl p-12 md:p-24 text-center border border-[#c8a96e]/10 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "repeating-linear-gradient(90deg, #c8a96e 0, #c8a96e 1px, transparent 1px, transparent 40px)" }} />
            
            <h3 className="font-serif text-4xl md:text-5xl italic text-[#f2f0e6] mb-8 relative z-10">
              Ready to build something extraordinary?
            </h3>
            <p className="text-[#f2f0e6]/70 mb-12 max-w-2xl mx-auto font-light relative z-10">
              Whether you are envisioning an eco-resort, a monumental pavilion, or a private sanctuary, our architects and craftsmen are ready to bring it to life.
            </p>
            <button 
              className="relative z-10 inline-block px-10 py-5 bg-[#c8a96e] text-[#0a1a0a] font-medium tracking-widest uppercase text-sm rounded-none hover:bg-[#e8c98e] transition-colors"
              data-testid="button-contact"
            >
              Initiate Dialogue
            </button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050a06] py-16 px-6 md:px-16 lg:px-32 border-t border-[#c8a96e]/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-serif tracking-[0.4em] text-sm text-[#f2f0e6]/50">BAANS INFRA</div>
          <div className="flex gap-8 text-sm font-light tracking-wider text-[#f2f0e6]/40 uppercase">
            <a href="#" className="hover:text-[#c8a96e] transition-colors">Projects</a>
            <a href="#" className="hover:text-[#c8a96e] transition-colors">Studio</a>
            <a href="#" className="hover:text-[#c8a96e] transition-colors">Journal</a>
            <a href="#" className="hover:text-[#c8a96e] transition-colors">Contact</a>
          </div>
          <div className="text-[#f2f0e6]/30 text-xs font-light">
            © {new Date().getFullYear()} Baans Infra. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Global styles for specific animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll-indicator {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .animate-scroll-indicator {
          animation: scroll-indicator 2s cubic-bezier(0.77, 0, 0.175, 1) infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}} />
    </div>
  );
}
