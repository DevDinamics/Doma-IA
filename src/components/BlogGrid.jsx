// src/components/BlogGrid.jsx
import React, { useState, useMemo } from 'react';

// Subcomponente con efecto Spotlight reactivo al mouse (estilo Linear/Vercel)
function SpotlightCard({ href, className = '', children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <a
      href={href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Brillo radial que sigue el cursor */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-500 z-0"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(161, 0, 255, 0.14), transparent 55%)`,
        }}
      />
      {children}
    </a>
  );
}

export default function BlogGrid({ posts = [] }) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Categorías dinámicas generadas a partir de los artículos de Sanity
  const categories = useMemo(() => {
    const unique = new Set(posts.map((p) => p?.category).filter(Boolean));
    return ['Todos', ...Array.from(unique)];
  }, [posts]);

  const featuredPost = useMemo(
    () => posts.find((post) => post?.featured) || posts[0] || null,
    [posts]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (post) => {
    if (!normalizedQuery) return true;
    return (
      (post.title || '').toLowerCase().includes(normalizedQuery) ||
      (post.excerpt || '').toLowerCase().includes(normalizedQuery) ||
      (post.category || '').toLowerCase().includes(normalizedQuery) ||
      (post.industry || '').toLowerCase().includes(normalizedQuery)
    );
  };

  const showFeatured =
    !normalizedQuery &&
    featuredPost &&
    (activeCategory === 'Todos' || featuredPost.category === activeCategory);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (!post) return false;
      if (showFeatured && post.slug === featuredPost?.slug) return false;
      const matchesCat =
        activeCategory === 'Todos' || post.category === activeCategory;
      return matchesCat && matchesSearch(post);
    });
  }, [posts, activeCategory, normalizedQuery, showFeatured, featuredPost]);

  return (
    <div className="space-y-12 sm:space-y-16">
      
      {/* DOCK DE CONTROL FLOTANTE (Filtros + Búsqueda + Modo de Vista) */}
      <div className="sticky top-4 z-30 p-2 sm:p-2.5 rounded-2xl sm:rounded-full bg-white/80 dark:bg-[#111119]/80 backdrop-blur-2xl border border-slate-200/80 dark:border-white/10 shadow-[0_12px_35px_rgba(0,0,0,0.06)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        
        {/* Pills de Categorías (scroll horizontal suave en móvil) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-gilroy font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-[#07070b] shadow-sm'
                    : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Buscador instantáneo + Switch Grid/Lista */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:w-64">
            <svg
              className="w-4 h-4 text-slate-400 dark:text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar artículo o industria..."
              className="w-full pl-9 pr-8 py-2 rounded-full bg-slate-100/80 dark:bg-white/[0.05] border border-transparent focus:border-[#a100ff]/50 focus:bg-white dark:focus:bg-[#161622] outline-none font-gilroy text-xs sm:text-sm text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white text-xs px-1 cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Toggle Vista Bento vs Lista Editorial */}
          <div className="hidden sm:flex items-center p-1 rounded-full bg-slate-100/90 dark:bg-white/[0.05] border border-slate-200/70 dark:border-white/[0.06]">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Vista cuadrícula"
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-white/15 text-[#a100ff] dark:text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-gray-200'
              }`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
                <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
                <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
                <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Vista lista editorial"
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-white/15 text-[#a100ff] dark:text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-700 dark:hover:text-gray-200'
              }`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ARTÍCULO DESTACADO — SHOWCASE EDITORIAL */}
      {showFeatured && (
        <SpotlightCard
          href={`/blog/${featuredPost.slug}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[32px] bg-white/90 dark:bg-[#0f0f17]/90 backdrop-blur-2xl border border-slate-200/80 dark:border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.05)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)] hover:border-[#a100ff]/40 transition-all duration-500"
        >
          {/* Imagen / GIF con zoom cinematográfico */}
          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden bg-slate-200 dark:bg-white/5">
            {featuredPost.image && (
              <img
                src={featuredPost.image}
                alt={featuredPost.imageAlt || featuredPost.title || ''}
                loading="eager"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/15"></div>

            {/* Badge flotante */}
            <div className="absolute top-5 left-5 flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md text-white font-poppins font-semibold text-[10px] uppercase tracking-[0.2em] border border-white/15">
                Destacado
              </span>
              {featuredPost.category && (
                <span className="px-3 py-1.5 rounded-full bg-[#a100ff]/90 backdrop-blur-md text-white font-gilroy font-semibold text-[11px]">
                  {featuredPost.category}
                </span>
              )}
            </div>
          </div>

          {/* Copy y metadatos */}
          <div className="lg:col-span-5 relative z-10 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-gilroy text-slate-500 dark:text-gray-400">
                {featuredPost.date && <span>{featuredPost.date}</span>}
                {featuredPost.date && featuredPost.readTime && <span>•</span>}
                {featuredPost.readTime && <span>{featuredPost.readTime}</span>}
              </div>

              <h2 className="font-poppins font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight leading-[1.18] group-hover:text-[#a100ff] dark:group-hover:text-[#c084fc] transition-colors">
                {featuredPost.title}
              </h2>

              {featuredPost.excerpt && (
                <p className="font-gilroy text-sm sm:text-base text-slate-600 dark:text-gray-300 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              )}
            </div>

            <div className="pt-5 border-t border-slate-200/70 dark:border-white/[0.08] flex items-center justify-between">
              <span className="font-gilroy font-semibold text-xs uppercase tracking-wider text-[#906ef1]">
                {featuredPost.industry || ''}
              </span>

              <span className="inline-flex items-center gap-2 font-poppins font-semibold text-sm text-slate-900 dark:text-white group-hover:text-[#437ceb] transition-colors">
                Leer nota
                <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-white/10 group-hover:bg-[#a100ff] group-hover:text-white flex items-center justify-center transition-all duration-300">
                  <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>
              </span>
            </div>
          </div>
        </SpotlightCard>
      )}

      {/* SECCIÓN DE PUBLICACIONES */}
      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h3 className="font-poppins font-bold text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight">
            {normalizedQuery
              ? `Resultados para "${searchQuery}"`
              : activeCategory === 'Todos'
              ? 'Últimas publicaciones'
              : activeCategory}
          </h3>
          <span className="font-gilroy text-xs text-slate-500 dark:text-gray-400 tabular-nums">
            {String(filteredPosts.length).padStart(2, '0')}{' '}
            {filteredPosts.length === 1 ? 'artículo' : 'artículos'}
          </span>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-[28px] bg-white/60 dark:bg-white/[0.02] border border-dashed border-slate-300 dark:border-white/10 space-y-3">
            <p className="font-poppins font-semibold text-slate-700 dark:text-gray-200">
              No encontramos artículos con ese filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Todos');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-full bg-[#a100ff] text-white font-gilroy font-semibold text-xs cursor-pointer hover:opacity-90 transition-opacity"
            >
              Ver todas las publicaciones
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* MODO BENTO VISUAL */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <SpotlightCard
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex flex-col rounded-[28px] bg-white/85 dark:bg-[#101018]/80 backdrop-blur-xl border border-slate-200/80 dark:border-white/[0.08] hover:border-[#906ef1]/50 hover:-translate-y-1 transition-all duration-500"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 dark:bg-white/5">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.imageAlt || post.title || ''}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  {post.category && (
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white font-gilroy font-semibold text-[10px] uppercase tracking-wider border border-white/10">
                      {post.category}
                    </span>
                  )}
                </div>

                <div className="relative z-10 flex flex-col flex-1 justify-between p-6 space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] font-gilroy text-slate-500 dark:text-gray-400">
                      {post.date && <span>{post.date}</span>}
                      {post.date && post.readTime && <span>•</span>}
                      {post.readTime && <span>{post.readTime}</span>}
                    </div>

                    <h4 className="font-poppins font-bold text-lg text-slate-900 dark:text-white leading-snug group-hover:text-[#a100ff] dark:group-hover:text-[#c084fc] transition-colors line-clamp-3">
                      {post.title}
                    </h4>

                    {post.excerpt && (
                      <p className="font-gilroy text-sm text-slate-600 dark:text-gray-400 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-xs font-gilroy font-semibold">
                    <span className="text-[#906ef1]">{post.industry || ''}</span>
                    <span className="text-slate-700 dark:text-gray-300 group-hover:text-[#437ceb] inline-flex items-center gap-1 transition-colors">
                      Leer →
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        ) : (
          /* MODO LISTA EDITORIAL (Minimalismo tipo revista) */
          <div className="divide-y divide-slate-200/80 dark:divide-white/[0.08] border-y border-slate-200/80 dark:border-white/[0.08]">
            {filteredPosts.map((post, idx) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-colors hover:bg-white/60 dark:hover:bg-white/[0.02] px-3 sm:px-5 rounded-2xl"
              >
                <div className="flex items-start sm:items-center gap-5 flex-1">
                  <span className="hidden md:block font-poppins font-bold text-xs text-slate-400 dark:text-gray-600 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="w-20 h-16 shrink-0 rounded-xl overflow-hidden bg-slate-200 dark:bg-white/5">
                    {post.image && (
                      <img
                        src={post.image}
                        alt={post.imageAlt || post.title || ''}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-gilroy">
                      {post.category && (
                        <span className="text-[#a100ff] font-bold uppercase tracking-wider">
                          {post.category}
                        </span>
                      )}
                      {post.category && post.date && (
                        <span className="text-slate-400">•</span>
                      )}
                      {post.date && (
                        <span className="text-slate-500 dark:text-gray-400">
                          {post.date}
                        </span>
                      )}
                      {post.date && post.readTime && (
                        <span className="text-slate-400">•</span>
                      )}
                      {post.readTime && (
                        <span className="text-slate-500 dark:text-gray-400">
                          {post.readTime}
                        </span>
                      )}
                    </div>
                    <h4 className="font-poppins font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-[#a100ff] dark:group-hover:text-[#c084fc] transition-colors">
                      {post.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pl-0 sm:pl-4">
                  <span className="text-xs font-gilroy font-medium text-slate-500 dark:text-gray-400">
                    {post.industry || ''}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-slate-200 dark:border-white/10 group-hover:border-[#a100ff] group-hover:bg-[#a100ff] group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <svg className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}