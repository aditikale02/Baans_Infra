import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Instagram, Linkedin, Pin } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const fadeUpParams = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }
};

const Section2Philosophy = () => (
  <section className="py-40 px-6 bg-[#0c140c] text-[#f6f2ea] flex flex-col items-center justify-center">
    <div className="max-w-[1100px] w-full flex flex-col items-center">
      <motion.p {...fadeUpParams} className="text-[#c8a65a] font-sans text-xs uppercase tracking-[0.3em] mb-16">
        Our Philosophy
      </motion.p>
      
      <motion.h2 {...fadeUpParams} className="font-serif italic text-center font-light leading-[1.15] text-[clamp(2.8rem,5vw,5rem)] mb-20 max-w-[900px]">
        "We do not force architecture onto nature.<br/>We discover the architecture already hidden within it."
      </motion.h2>

      <motion.div {...fadeUpParams} className="w-full max-w-[600px] h-[120px] mb-20 flex justify-center">
        <svg viewBox="0 0 600 120" className="w-full h-full stroke-[#c8a65a] stroke-1 fill-none">
          <motion.path 
            d="M 50 100 Q 150 110 300 95 T 550 100 M 150 100 Q 140 60 160 20 M 155 60 Q 170 50 180 55 M 350 95 Q 360 50 340 10 M 345 50 Q 330 40 320 45" 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>

      <motion.div {...fadeUpParams} className="max-w-[640px] text-center font-sans font-light text-[#f6f2ea]/80 leading-[1.8]">
        <p className="mb-6">
          Founded on the conviction that the built world can regenerate rather than deplete, our studio operates at the intersection of parametric design and generational craftsmanship.
        </p>
        <p>
          We use bamboo not merely as a material, but as a teacher. Its flexibility informs our engineering, its growth rate defines our sustainability, and its warmth shapes the human experience within our structures.
        </p>
      </motion.div>
    </div>
  </section>
);

const Section3Principles = () => {
  const principles = [
    {
      num: "01",
      title: "Nature First",
      desc: "Every structure begins by understanding the land, light, wind, and rhythm of nature.",
      icon: <path d="M 12 24 C 12 12, 24 12, 24 24 C 24 36, 12 36, 12 24 Z M 12 24 C 5 24, 0 12, 12 12" />
    },
    {
      num: "02",
      title: "Deep Craftsmanship",
      desc: "Every joint, weave, and curve reflects human precision and patience.",
      icon: <path d="M 8 8 L 40 40 M 8 40 L 40 8 M 24 8 L 24 40 M 8 24 L 40 24" />
    },
    {
      num: "03",
      title: "Emotional Architecture",
      desc: "Spaces are designed not only to function, but to emotionally transform the people inside them.",
      icon: <path d="M 24 24 m -16 0 a 16 16 0 1 0 32 0 a 16 16 0 1 0 -32 0 M 24 24 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0" />
    },
    {
      num: "04",
      title: "Sustainability",
      desc: "Architecture should regenerate the earth, not compete against it.",
      icon: <path d="M 4 24 A 20 20 0 0 1 44 24 M 24 24 C 24 16, 32 16, 32 24 C 32 32, 24 32, 24 24" />
    }
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea] border-t border-[#f6f2ea]/10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {principles.map((p, i) => (
          <motion.div 
            key={p.num} 
            {...fadeUpParams}
            transition={{ ...fadeUpParams.transition, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group p-6 bg-transparent"
          >
            <div className="text-[#c8a65a] font-sans text-xs mb-8">{p.num}</div>
            <svg viewBox="0 0 48 48" className="w-12 h-12 mb-8 stroke-[#c8a65a] stroke-1 fill-none group-hover:drop-shadow-[0_0_8px_rgba(200,166,90,0.4)] transition-all">
              {p.icon}
            </svg>
            <h3 className="font-serif text-[1.4rem] mb-4">{p.title}</h3>
            <p className="font-sans text-sm text-[#f6f2ea]/60 leading-[1.7]">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Section4Showcase = () => (
  <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea]">
    <div className="max-w-[1400px] mx-auto">
      <motion.div {...fadeUpParams} className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <div>
          <h2 className="font-serif text-4xl mb-2">The Floating Pavilion</h2>
          <p className="font-sans text-sm text-[#c8a65a]">Bali, Indonesia — 2026 — Bamboo Hospitality Architecture</p>
        </div>
        <p className="max-w-md font-serif italic text-lg text-[#f6f2ea]/80 text-right">
          "Designed to breathe with the surrounding forest, the pavilion invites light, wind, and nature to become part of the living experience."
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-full aspect-video rounded-[32px] overflow-hidden bg-[#111]"
      >
        <svg viewBox="0 0 1600 900" className="w-full h-full absolute inset-0 preserve-3d" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a251a" />
              <stop offset="100%" stopColor="#0c140c" />
            </linearGradient>
            <linearGradient id="light-ray" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c8a65a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#c8a65a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#bg-grad)" />
          {/* Bamboo columns */}
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M ${100 + i * 120} 900 Q ${120 + i * 110} 450 ${150 + i * 100} -50`} fill="none" stroke="#3a2a18" strokeWidth={15 + Math.random() * 10} opacity={0.8} />
          ))}
          {/* Light rays */}
          <polygon points="400,0 800,0 1200,900 600,900" fill="url(#light-ray)" opacity="0.6" style={{ mixBlendMode: 'screen' }} />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c140c] via-transparent to-transparent opacity-80" />
      </motion.div>

      <motion.div {...fadeUpParams} className="mt-8 text-center font-sans text-xs tracking-widest text-[#f6f2ea]/60">
        ← 01 / 05 →
      </motion.div>
    </div>
  </section>
);

const Section5Process = () => {
  const stages = [
    { title: "Land Understanding", desc: "Studying sunlight, wind, terrain, and surrounding ecology." },
    { title: "Concept Sketching", desc: "Transforming observations into organic structural ideas." },
    { title: "Material Research", desc: "Selecting bamboo species and construction systems." },
    { title: "Craftsmanship", desc: "Hand-built weaving, joining, and structural detailing." },
    { title: "Final Experience", desc: "Creating architecture that feels alive." }
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea] flex justify-center">
      <div className="max-w-[800px] w-full relative">
        <motion.div 
          className="absolute left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#c8a65a] to-[#c8a65a]/0"
          initial={{ scaleY: 0, originY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {stages.map((stage, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
            className="relative pl-16 py-8"
          >
            <div className="absolute left-[13px] top-[40px] w-2 h-2 rounded-full bg-[#c8a65a]" />
            <div className="text-[#c8a65a] font-sans text-xs mb-2">0{i + 1}</div>
            <h3 className="font-serif text-[1.6rem] mb-2">{stage.title}</h3>
            <p className="font-sans text-sm text-[#f6f2ea]/60">{stage.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Section6Materials = () => (
  <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea]">
    <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
      <motion.div {...fadeUpParams} className="md:col-span-7 h-[600px] rounded-3xl overflow-hidden relative">
        <svg viewBox="0 0 800 600" className="w-full h-full object-cover">
          <rect width="800" height="600" fill="#131811" />
          {[...Array(30)].map((_, i) => (
            <circle key={i} cx={Math.random() * 800} cy={Math.random() * 600} r={20 + Math.random() * 80} fill="none" stroke="#c8a65a" strokeWidth={1 + Math.random() * 3} opacity={0.1 + Math.random() * 0.3} />
          ))}
          <circle cx="400" cy="300" r="150" fill="none" stroke="#c8a65a" strokeWidth="2" opacity="0.6" />
          <circle cx="400" cy="300" r="140" fill="none" stroke="#c8a65a" strokeWidth="0.5" opacity="0.8" />
        </svg>
      </motion.div>
      
      <div className="md:col-span-5 flex flex-col justify-center">
        <motion.p {...fadeUpParams} className="text-[#c8a65a] font-sans text-xs uppercase tracking-[0.3em] mb-6">THE MATERIAL</motion.p>
        <motion.h2 {...fadeUpParams} className="font-serif text-[3rem] leading-tight mb-8">The Intelligence of Bamboo</motion.h2>
        <motion.p {...fadeUpParams} className="font-sans text-[#f6f2ea]/70 leading-[1.8] mb-12">
          Bamboo combines flexibility, strength, rapid regeneration, and natural beauty into one of the world's most sustainable materials. Each culm harvested causes the root system to produce two or three more — making bamboo architecture inherently regenerative.
        </motion.p>
        
        <div className="w-full h-[1px] bg-[#f6f2ea]/10 mb-8" />
        
        {[
          { stat: "3×", label: "Faster Regrowth Than Timber" },
          { stat: "52 MPa", label: "Tensile Strength" },
          { stat: "Carbon", label: "Negative Lifecycle" },
          { stat: "100%", label: "Naturally Renewable" }
        ].map((item, i) => (
          <motion.div key={i} {...fadeUpParams} transition={{ delay: i * 0.1 }} className="flex justify-between items-center py-4 border-b border-[#f6f2ea]/10">
            <span className="font-serif text-2xl text-[#c8a65a]">{item.stat}</span>
            <span className="font-sans text-sm text-[#f6f2ea]/60">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Section7ProjectsGrid = () => {
  const projects = [
    { title: "Bamboo Forest House", loc: "Ubud, Bali — Residential", year: "2025", span: "col-span-1 md:col-span-2 row-span-2", color: "#1a2f1c" },
    { title: "River Crossing Pavilion", loc: "Lombok, Indonesia — Public Architecture", year: "2025", span: "col-span-1", color: "#251c14" },
    { title: "The Woven Canopy", loc: "Chiang Mai, Thailand — Hospitality", year: "2024", span: "col-span-1", color: "#161b22" },
    { title: "Earth Lodge", loc: "Auroville, India — Residential", year: "2024", span: "col-span-1 md:col-span-2", color: "#2d241c" },
    { title: "Tidal Meditation Center", loc: "Maldives — Wellness Architecture", year: "2025", span: "col-span-1", color: "#18242b" },
    { title: "The Living Grid", loc: "Singapore — Commercial", year: "2026", span: "col-span-1", color: "#22251a" }
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div {...fadeUpParams} className="mb-16 flex items-baseline gap-6">
          <h2 className="font-sans text-xs uppercase tracking-[0.3em] text-[#c8a65a]">Selected Works</h2>
          <span className="font-serif text-6xl text-[#f6f2ea]/10 leading-none">06</span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              whileHover="hover"
              className={`relative rounded-[20px] overflow-hidden group bg-[#111] cursor-pointer ${p.span}`}
            >
              <svg className="absolute inset-0 w-full h-full preserve-3d" preserveAspectRatio="none">
                <rect width="100%" height="100%" fill={p.color} />
                <circle cx="50%" cy="50%" r="40%" fill="none" stroke="#ffffff" opacity="0.05" strokeWidth="20" />
              </svg>
              <motion.div 
                variants={{ hover: { opacity: 1 } }}
                className="absolute inset-0 bg-[#c8a65a]/30 opacity-0 transition-opacity duration-500"
              />
              <motion.div 
                variants={{ hover: { y: -8 } }}
                className="absolute inset-0 p-8 flex flex-col justify-end transition-transform duration-500"
              >
                <div className="text-[#c8a65a] text-xs font-sans mb-2">{p.year}</div>
                <h3 className="font-serif text-2xl mb-1">{p.title}</h3>
                <p className="font-sans text-xs text-[#f6f2ea]/70">{p.loc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Section8Craftsmanship = () => (
  <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea] text-center">
    <div className="max-w-[1400px] mx-auto">
      <motion.h2 {...fadeUpParams} className="font-serif italic text-[4rem] mb-16">Built by Human Hands</motion.h2>
      
      <motion.div 
        {...fadeUpParams}
        className="w-full aspect-[21/9] rounded-[32px] overflow-hidden relative mb-16 bg-[#18120c]"
      >
        <svg viewBox="0 0 1200 600" className="w-full h-full object-cover">
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c8a65a" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#18120c" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="1200" height="600" fill="url(#glow)" />
          {/* Abstract weaving hands representation */}
          <path d="M 400 300 Q 500 200 600 300 T 800 300" fill="none" stroke="#f6f2ea" opacity="0.2" strokeWidth="8" />
          <path d="M 450 350 Q 550 250 650 350 T 850 350" fill="none" stroke="#c8a65a" opacity="0.3" strokeWidth="4" />
        </svg>
      </motion.div>

      <motion.p {...fadeUpParams} className="max-w-[800px] mx-auto font-sans text-lg text-[#f6f2ea]/80 leading-[1.8] mb-16">
        Behind every structure is a collective of artisans, engineers, thinkers, and builders — shaping architecture through craft, patience, and care.
      </motion.p>

      <motion.div {...fadeUpParams} className="flex justify-center flex-wrap gap-12 font-sans text-sm tracking-widest uppercase text-[#c8a65a]">
        <span>40+ Artisans in Our Network</span>
        <span>12+ Years Combined Mastery</span>
        <span>All Structures Hand-Built</span>
      </motion.div>
    </div>
  </section>
);

const Section9StudioStory = () => (
  <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea]">
    <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
      <div className="lg:col-span-7 flex flex-col justify-center">
        <motion.p {...fadeUpParams} className="text-[#c8a65a] font-sans text-xs uppercase tracking-[0.3em] mb-6">THE STUDIO</motion.p>
        <motion.h2 {...fadeUpParams} className="font-serif italic text-[3.5rem] leading-tight mb-8">Architecture as a Living Practice</motion.h2>
        <motion.div {...fadeUpParams} className="font-sans text-[#f6f2ea]/70 leading-[1.8] mb-12 space-y-6">
          <p>Founded with a belief that architecture should exist in harmony with nature, Baans Infra combines engineering, craftsmanship, and environmental sensitivity into every project.</p>
          <p>We are architects, material researchers, craftspeople, and ecologists — united by the conviction that the built world can regenerate rather than deplete.</p>
        </motion.div>
        <motion.div {...fadeUpParams} className="flex gap-8 border-t border-[#f6f2ea]/10 pt-8 font-sans text-sm text-[#c8a65a]">
          <span>Founded 2018</span>
          <span>34 Projects Completed</span>
          <span>9 Countries</span>
        </motion.div>
      </div>

      <div className="lg:col-span-5 grid grid-cols-2 grid-rows-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <motion.div key={i} {...fadeUpParams} transition={{ delay: i * 0.1 }} className="bg-[#151a13] rounded-[24px] aspect-square overflow-hidden relative">
             <svg viewBox="0 0 200 200" className="w-full h-full opacity-60 mix-blend-overlay">
               <rect width="200" height="200" fill="#1b2419" />
               <circle cx={Math.random()*200} cy={Math.random()*200} r={50} fill="#c8a65a" opacity="0.2" />
             </svg>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Section10Press = () => {
  const press = [
    { pub: "Dezeen", title: "The Future of Bamboo Architecture", year: "2025" },
    { pub: "ArchDaily", title: "BAANS INFRA's Radical Return to Nature", year: "2025" },
    { pub: "Wallpaper*", title: "Craft-First Design Ateliers to Watch", year: "2024" },
    { pub: "Frame Magazine", title: "Material Intelligence in Practice", year: "2024" },
    { pub: "Azure Magazine", title: "Living Architecture: Bamboo's Second Moment", year: "2023" }
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea] overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.h2 {...fadeUpParams} className="font-sans text-xs uppercase tracking-[0.3em] text-[#c8a65a] mb-16">Press & Recognition</motion.h2>
        
        <div className="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory hide-scrollbar">
          {press.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="min-w-[300px] md:min-w-[400px] snap-center bg-[hsl(150,20%,11%)] p-8 rounded-[20px] border border-[#f6f2ea]/5 group cursor-pointer shrink-0 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-sans font-bold text-sm mb-4">{p.pub}</h3>
                <p className="font-serif italic text-2xl mb-8 leading-snug">{p.title}</p>
              </div>
              <div className="flex justify-between items-center text-sm text-[#f6f2ea]/50">
                <span>{p.year}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Section11Testimonials = () => {
  const testimonials = [
    { quote: "Working with BAANS INFRA felt less like commissioning a building and more like discovering a piece of the landscape itself. The pavilion breathes with us.", author: "Ananya Sharma", role: "Private Client, Ubud" },
    { quote: "Their command of bamboo as both structural and aesthetic material is unlike anything I've seen in contemporary practice.", author: "Marcus Webb", role: "Resort Developer, Lombok" },
    { quote: "Every detail carries intention — you feel the intelligence of the material and the intelligence of the makers simultaneously.", author: "Dr. Priya Nair", role: "Wellness Center Director, Kerala" },
    { quote: "The most alive building I've ever inhabited. It changes with the weather, with the light, with the season.", author: "Hiroshi Tanaka", role: "Residential Client, Kyoto" }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-40 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea] flex justify-center text-center border-t border-[#f6f2ea]/5">
      <div className="max-w-[900px] w-full relative h-[350px] flex flex-col items-center">
        <div className="font-serif text-[6rem] text-[#c8a65a] leading-none mb-8">"</div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.8 }}
            className="absolute top-[120px] left-0 right-0"
          >
            <p className="font-serif italic text-[clamp(1.4rem,2.5vw,2.2rem)] leading-relaxed mb-8">{testimonials[current].quote}</p>
            <p className="font-sans text-sm text-[#f6f2ea]/80">{testimonials[current].author}</p>
            <p className="font-sans text-xs text-[#c8a65a] mt-1">{testimonials[current].role}</p>
          </motion.div>
        </AnimatePresence>
        
        <div className="absolute bottom-0 flex gap-3">
          {testimonials.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrent(i)}
              data-testid={`btn-testimonial-${i}`}
              className={`w-2 h-2 rounded-full transition-colors duration-500 ${i === current ? 'bg-[#c8a65a]' : 'bg-[#f6f2ea]/20'}`}
              aria-label={`Show testimonial ${i+1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Section12FAQ = () => {
  const faqs = [
    { q: "What makes bamboo structurally reliable?", a: "Bamboo's tensile strength rivals steel in tension, and its hollow culm structure provides exceptional stiffness-to-weight ratios. We use engineered bamboo jointing systems proven across decades of tropical construction." },
    { q: "How long do bamboo structures last?", a: "Properly treated and designed bamboo structures can last 30–60 years. Our treatment processes address moisture, insects, and UV — the primary causes of bamboo degradation." },
    { q: "Can bamboo architecture work globally?", a: "Yes. We design with climate in mind. Our structures have been built across tropical, temperate, and coastal climates, adapting material selection and design to each environment." },
    { q: "How sustainable is bamboo construction?", a: "Bamboo is carbon-negative through its rapid regrowth cycle. Our supply chain prioritizes certified, locally-sourced material where possible, and we design for full end-of-life material recovery." },
    { q: "What types of projects do you design?", a: "Residential homes, hospitality pavilions, wellness centers, public architecture, and commercial installations. We work from private residences to multi-structure resorts." }
  ];

  return (
    <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#0c140c] text-[#f6f2ea]">
      <div className="max-w-[800px] mx-auto">
        <motion.h2 {...fadeUpParams} className="font-serif text-3xl mb-16">Frequently Asked Questions</motion.h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <motion.div key={i} {...fadeUpParams} transition={{ delay: i * 0.1 }}>
              <AccordionItem value={`item-${i}`} className="border-b border-[#f6f2ea]/10 py-2">
                <AccordionTrigger className="font-sans font-medium text-base text-[#f6f2ea] hover:no-underline hover:text-[#c8a65a] transition-colors" data-testid={`faq-trigger-${i}`}>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-[#f6f2ea]/70 leading-relaxed pt-2 pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

const Section13CTA = () => (
  <section className="relative h-[80vh] bg-[#0c140c] flex items-center justify-center overflow-hidden">
    <motion.div 
      initial={{ scale: 1.1, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 2.5, ease: "easeOut" }}
      className="absolute inset-0 pointer-events-none"
    >
      <svg viewBox="0 0 1000 1000" className="w-full h-full object-cover">
        <rect width="1000" height="1000" fill="#131008" />
        <radialGradient id="sun" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#c8a65a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0c140c" stopOpacity="1" />
        </radialGradient>
        <rect width="1000" height="1000" fill="url(#sun)" />
        {/* Subtle bamboo silhouttes */}
        {[...Array(15)].map((_, i) => (
          <path key={i} d={`M ${i*80} 1000 Q ${i*70 + 50} 500 ${i*90} -100`} stroke="#241a0b" strokeWidth={10 + Math.random()*20} fill="none" opacity={0.6} />
        ))}
      </svg>
    </motion.div>

    <div className="relative z-10 text-center px-6">
      <motion.h2 {...fadeUpParams} className="font-serif italic text-[clamp(3rem,6vw,5rem)] mb-6 text-[#f6f2ea]">
        Let's Build With Nature
      </motion.h2>
      <motion.p {...fadeUpParams} transition={{ delay: 0.2 }} className="font-sans text-[#f6f2ea]/80 mb-12 max-w-[500px] mx-auto">
        Architecture shaped through craft, engineering, and environmental harmony.
      </motion.p>
      <motion.button 
        {...fadeUpParams} transition={{ delay: 0.4 }}
        data-testid="button-cta-start"
        className="px-10 py-4 font-serif text-[1.2rem] text-[#f6f2ea] border border-[#f6f2ea]/40 bg-[#f6f2ea]/[0.08] backdrop-blur-[12px] hover:bg-[#c8a65a] hover:text-[#0c140c] hover:border-[#c8a65a] transition-all duration-500 rounded-full"
      >
        Start Your Project
      </motion.button>
    </div>
  </section>
);

const Section14Footer = () => (
  <footer className="bg-[#0c140c] text-[#f6f2ea] pt-24 pb-8 px-6 md:px-16 lg:px-32 border-t border-[#f6f2ea]/10 font-sans">
    <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-24">
      <div>
        <div className="font-serif tracking-[0.4em] text-sm mb-6">BAANS INFRA</div>
        <p className="text-[#f6f2ea]/60 text-sm mb-8">Architecture discovered within nature.</p>
        <div className="flex gap-4 text-[#f6f2ea]/60">
          <a href="#" aria-label="Instagram" className="hover:text-[#c8a65a]"><Instagram size={20} /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-[#c8a65a]"><Linkedin size={20} /></a>
          <a href="#" aria-label="Pinterest" className="hover:text-[#c8a65a]"><Pin size={20} /></a>
        </div>
      </div>
      
      <div className="flex flex-col gap-4 text-sm text-[#f6f2ea]/60">
        <a href="#" data-testid="link-projects" className="hover:text-[#c8a65a] hover:underline underline-offset-4 decoration-[#c8a65a] transition-all w-fit">Projects</a>
        <a href="#" data-testid="link-studio" className="hover:text-[#c8a65a] hover:underline underline-offset-4 decoration-[#c8a65a] transition-all w-fit">Studio</a>
        <a href="#" data-testid="link-process" className="hover:text-[#c8a65a] hover:underline underline-offset-4 decoration-[#c8a65a] transition-all w-fit">Process</a>
        <a href="#" data-testid="link-journal" className="hover:text-[#c8a65a] hover:underline underline-offset-4 decoration-[#c8a65a] transition-all w-fit">Journal</a>
        <a href="#" data-testid="link-contact" className="hover:text-[#c8a65a] hover:underline underline-offset-4 decoration-[#c8a65a] transition-all w-fit">Contact</a>
      </div>

      <div className="text-sm text-[#f6f2ea]/60 flex flex-col gap-2 md:text-right">
        <p>studio@baansinfra.com</p>
        <p>+62 361 000 0000</p>
        <p>Ubud, Bali, Indonesia</p>
      </div>
    </div>
    
    <div className="w-full h-[1px] bg-[#f6f2ea]/10 mb-8" />
    <div className="text-center text-xs text-[#f6f2ea]/40">
      © 2026 BAANS INFRA. All rights reserved.
    </div>
  </footer>
);

export const BelowFold = () => {
  return (
    <>
      <Section2Philosophy />
      <Section3Principles />
      <Section4Showcase />
      <Section5Process />
      <Section6Materials />
      <Section7ProjectsGrid />
      <Section8Craftsmanship />
      <Section9StudioStory />
      <Section10Press />
      <Section11Testimonials />
      <Section12FAQ />
      <Section13CTA />
      <Section14Footer />
    </>
  );
};
