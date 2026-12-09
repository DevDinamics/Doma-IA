import React, { useEffect, useState, useRef } from 'react';

// Sub-componente para cada tarjeta individual con centrado óptico y Bento Grid
const MetricCard = ({ 
  target, 
  prefix = "", 
  suffix = "", 
  unit = "",
  text, 
  staticValue = null,
  textColorClass = "text-[#906ef1]", 
  glowColor = "from-[#906ef1]/25", 
  delay = 0 
}) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || staticValue) return;

    let startTime = null;
    const duration = 2000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(animate);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, target, delay, staticValue]);

  return (
    <div
      ref={cardRef}
      style={{ 
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      className={`group relative p-6 py-10 sm:p-7 xl:p-8 min-h-[200px] sm:min-h-[240px] rounded-[28px] sm:rounded-[32px] bg-white/80 dark:bg-[#12121a]/70 backdrop-blur-xl border border-slate-200/80 dark:border-white/[0.07] flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-1000 will-change-transform gap-3.5 sm:gap-4
        ${isVisible 
          ? 'translate-y-0 scale-100 opacity-100 blur-0' 
          : 'translate-y-12 scale-[0.94] opacity-0 blur-md'}
        hover:border-slate-300 dark:hover:border-white/[0.15] hover:bg-white dark:hover:bg-[#161622]/90 hover:-translate-y-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]
      `}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-white/25 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-b ${glowColor} to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>

      {/* Cifra principal: text-5xl en móvil */}
      <div className="relative z-10 flex items-baseline justify-center gap-1.5 w-full">
        <span 
          className={`font-poppins font-extrabold text-5xl sm:text-4xl lg:text-3xl xl:text-[42px] tracking-tight leading-tight tabular-nums transition-transform duration-500 ease-out group-hover:scale-[1.03] ${textColorClass}`}
        >
          {staticValue ? staticValue : `${prefix}${count}${suffix}`}
        </span>

        {/* Unidad */}
        {unit && (
          <span className={`font-poppins font-semibold text-base sm:text-base xl:text-lg tracking-normal ${textColorClass}`}>
            {unit}
          </span>
        )}
      </div>

      {/* Descripción legible */}
      <p className="relative z-10 font-gilroy font-normal text-slate-500 dark:text-gray-400 text-xs sm:text-[11px] xl:text-xs uppercase tracking-[0.14em] leading-relaxed max-w-[260px] sm:max-w-[210px] group-hover:text-slate-800 dark:group-hover:text-gray-200 m-0">
        {text}
      </p>
    </div>
  );
};

// Componente Principal
export default function MetricsGrid() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="metrics" className="relative pt-6 pb-20 sm:pt-8 sm:pb-28 lg:pt-10 lg:pb-32 px-4 sm:px-6 bg-slate-50 dark:bg-[#0a0a0f] overflow-hidden">
      
      {/* Línea divisoria superior */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-px bg-gradient-to-r from-transparent via-slate-300/40 dark:via-white/10 to-transparent"></div>

      <div className="max-w-6xl xl:max-w-7xl mx-auto relative z-10">
        
        {/* Encabezado */}
        <div 
          ref={headerRef}
          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
          className={`text-center max-w-4xl mx-auto mb-10 sm:mb-14 transition-all duration-700 transform
            ${headerVisible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-6 opacity-0 blur-sm'}
          `}
        >
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl lg:text-[40px] text-slate-900 dark:text-white tracking-tight leading-[1.25] sm:leading-[1.2]">
            En el <span className="text-[#a100ff]">mundo digital</span>, las empresas aprendieron cómo estar siempre disponibles... en el{' '}
            <span className="text-[#437ceb]">
              mundo físico no.
            </span>
          </h2>
        </div>

        {/* Retícula Bento Responsiva Intercalada (Violeta / Azul / Violeta / Azul) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* 1. Violeta */}
          <MetricCard 
            staticValue="75%"
            text="de los clientes esperan recibir atención dentro de los primeros 5 minutos." 
            textColorClass="text-[#906ef1]"
            glowColor="from-[#906ef1]/25"
            delay={100}
          />
          {/* 2. Azul */}
          <MetricCard 
            target={70} 
            suffix="%" 
            text="De las consultas en sucursal nunca reciben respuesta" 
            textColorClass="text-[#437ceb]"
            glowColor="from-[#437ceb]/25"
            delay={220}
          />
          {/* 3. Violeta */}
          <MetricCard 
            target={30} 
            prefix="~"
            suffix="%" 
            text="Rotación anual de personal operativo" 
            textColorClass="text-[#906ef1]"
            glowColor="from-[#906ef1]/25"
            delay={340}
          />
          {/* 4. Azul */}
          <MetricCard 
            target={200} 
            prefix="$"
            suffix="K"
            unit="MXN"
            text="Costo promedio por reemplazar una posición" 
            textColorClass="text-[#437ceb]"
            glowColor="from-[#437ceb]/25"
            delay={460}
          />
        </div>
      </div>
    </section>
  );
}