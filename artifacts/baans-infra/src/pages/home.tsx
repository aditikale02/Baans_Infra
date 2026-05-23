import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";
import forestDeep from "@assets/WhatsApp_Image_2026-05-23_at_1.16.46_PM_1779529629390.jpeg";
import forestFlat from "@assets/WhatsApp_Image_2026-05-23_at_1.16.46_PM_(1)_1779529619902.jpeg";
import { BelowFold } from "@/components/BelowFold";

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
          className="absolute rounded-full"
          style={{
            backgroundColor: p.id % 2 === 0 ? "#d4c87a" : "#9ab87a",
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            filter: "blur(0.5px)",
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
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Derived values for the scene transitions
  
  // Scene 1: Background gradient and initial elements
  const isScene1 = scrollProgress < 0.2;
  
  // Scene 5: Grayscale filter (0 to 1 grayscale initially, transitioning back to 0 between 65% and 80%)
  const getGrayscale = () => {
    if (scrollProgress < 0.6) return 1;
    if (scrollProgress >= 0.6 && scrollProgress <= 0.8) {
      return 1 - ((scrollProgress - 0.6) / 0.2);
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
        <motion.div 
          className="sticky top-0 h-screen w-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: mounted ? 1 : 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          
          {/* Main background gradient and filter container */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ filter: `grayscale(${getGrayscale()})` }}
          >
            {/* Layer 1: Deep background atmosphere — forestDeep image, centered, slight parallax */}
            <motion.div
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundImage: `url(${forestDeep})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                y: scrollProgress * -30,
                scale: 1.05,
              }}
            />

            {/* Layer 2: Darkening vignette overlay — pulls darkness into corners */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(5,10,6,0.7) 100%)' }}
            />
            
            {/* Layer 3: Flat forest foreground overlay — partial opacity, blended over top */}
            <motion.div
              className="absolute inset-0 w-full h-full"
              style={{
                backgroundImage: `url(${forestFlat})`,
                backgroundSize: "cover",
                backgroundPosition: "center bottom",
                opacity: 0.35,
                mixBlendMode: "multiply",
                y: scrollProgress * -60,
              }}
            />

            {/* Layer 4: God rays from top center — additive warm light */}
            <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse 60% 80% at 50% -10%, rgba(200, 180, 120, 0.5) 0%, transparent 65%)' }}
            />
            
            {/* Layer 5: Bottom fog/darkness gradient */}
            <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#050a06] to-transparent pointer-events-none z-10" />

            {/* Visual Layers */}
            <FloatingParticles />
            <Fireflies />
            
            <MinimalistFigures progress={scrollProgress} />
            <SketchLines progress={scrollProgress} />
            <WovenStructure progress={scrollProgress} />
            
            {/* Warm overlay sweeps in at Scene 5 */}
            <div 
              className="absolute inset-0 pointer-events-none mix-blend-overlay z-40 transition-opacity duration-100"
              style={{ opacity: getWarmthOpacity(), background: 'rgba(200, 160, 80, 1)' }}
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
              <h2 className="font-serif italic text-4xl md:text-6xl lg:text-7xl font-light text-[#f2f0e6]" style={{ textShadow: '0 2px 40px rgba(0,0,0,0.8)' }}>
                Architecture Grown From Nature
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
              <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] font-light tracking-tight text-[#f2f0e6] mb-6 drop-shadow-xl" style={{ textShadow: '0 0 120px rgba(200,160,80,0.3), 0 2px 40px rgba(0,0,0,0.8)' }}>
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

        </motion.div>
      </div>

      {/* BELOW THE FOLD SECTION */}
      <BelowFold />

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
