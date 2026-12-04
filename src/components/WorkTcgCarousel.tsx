import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X, ZoomIn } from 'lucide-react';
import {
  PORTFOLIO_CARDS,
  PortfolioCardGroup,
  PortfolioCardPhoto,
  WHATSAPP_URL,
  WORK_CASES,
} from '../config/siteConfig';

type RubricTab =
  | 'carrusel'
  | 'cuadricula'
  | PortfolioCardGroup;

type GridFilter = 'todas' | PortfolioCardGroup;

const RUBRIC_TABS: { id: Exclude<RubricTab, 'carrusel'>; label: string }[] = [
  { id: 'cuadricula', label: 'Todas las fotos' },
  { id: 'gato-veggie', label: 'Gato Veggie' },
  { id: 'sano', label: 'Sano · Libros' },
  { id: 'inmuebles', label: 'Espacios e inmuebles' },
  { id: 'comercios', label: 'Comercios' },
  { id: 'cuadros', label: 'Cuadros' },
];

export const WorkTcgCarousel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RubricTab>('carrusel');
  const [gridFilter, setGridFilter] = useState<GridFilter>('todas');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [lightboxList, setLightboxList] = useState<PortfolioCardPhoto[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  const swipeStartX = useRef<number | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);
  const thumbBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = PORTFOLIO_CARDS.length;

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (activeTab !== 'carrusel' || !isPlaying || isHovered || lightboxList !== null) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [activeTab, isPlaying, isHovered, lightboxList, total]);

  // Centra suavemente la miniatura activa solo en el eje horizontal sin mover el scroll vertical
  useEffect(() => {
    const container = thumbStripRef.current;
    const btn = thumbBtnRefs.current[activeIndex];
    if (!container || !btn) return;
    const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeIndex]);

  useEffect(() => {
    if (!lightboxList) return;
    const len = lightboxList.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxList(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i + 1) % len);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i - 1 + len) % len);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxList]);

  const openLightbox = (list: PortfolioCardPhoto[], index: number) => {
    setLightboxList(list);
    setLightboxIndex(index);
  };

  const cardWidth = isMobile ? 248 : 296;
  const cardHeight = isMobile ? 364 : 424;
  const stepX = isMobile ? 264 : 322;
  const angleStepDeg = isMobile ? 8 : 7;
  const halfTotal = Math.floor(total / 2);

  const stepPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const stepNext = () => setActiveIndex((i) => (i + 1) % total);

  const scrollThumbs = (delta: number) => {
    if (!thumbStripRef.current) return;
    thumbStripRef.current.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handleTabToggle = (tabId: Exclude<RubricTab, 'carrusel'>) => {
    setActiveTab((prev) => (prev === tabId ? 'carrusel' : tabId));
  };

  const currentCard = PORTFOLIO_CARDS[activeIndex];

  const filteredGridCards =
    gridFilter === 'todas'
      ? PORTFOLIO_CARDS
      : PORTFOLIO_CARDS.filter((c) => c.group === gridFilter);

  const selectedCase = WORK_CASES.find((c) => c.id === activeTab);
  const selectedCaseCards: PortfolioCardPhoto[] = selectedCase
    ? PORTFOLIO_CARDS.filter((c) => c.group === selectedCase.id)
    : [];

  return (
    <section
      id="trabajos"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FFF3E6] via-[#FFF8F2] to-[#FFF2E5] py-16 text-[#1C2260] transition-colors duration-300 sm:py-22 dark:from-[#0A0E26] dark:via-[#10163E] dark:to-[#141A46] dark:text-white"
    >
      {/* Orbes luminosos de fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#F48FC8]/25 blur-[120px] dark:bg-[#F48FC8]/20" />
        <div className="absolute -right-24 bottom-12 h-[420px] w-[420px] rounded-full bg-[#FF9A52]/22 blur-[125px] dark:bg-[#FF9A52]/16" />
      </div>

      <div className="relative mx-auto max-w-[1180px] px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#B8256E] uppercase dark:text-[#F48FC8]">
              Mis trabajos reales
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-5xl dark:text-white">
              Ya lo hice para otros locales. Ahora lo hago en el tuyo.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#3A3558] dark:text-[#D6DFFF]">
              Intercalo rubros distintos en cada giro para que veas cómo adapto la luz y la estética a cada negocio. Tocá cualquier foto para abrirla en su tamaño real.
            </p>
          </div>

          {activeTab === 'carrusel' ? (
            <div className="flex items-center gap-2 self-start rounded-2xl border border-[#1C2260]/12 bg-white/80 p-1.5 backdrop-blur-xl shadow-xs shrink-0 md:self-auto dark:border-white/20 dark:bg-white/10">
              <span className="tabular-nums px-2.5 text-xs font-extrabold text-[#1C2260] dark:text-[#FAD6EE]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pausar rotación' : 'Reanudar rotación'}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#1C2260]/15 bg-[#1C2260] px-3.5 text-xs font-bold text-white hover:bg-[#2A3BD1] transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:border-white/20 dark:bg-white/15 dark:hover:bg-white/25"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isPlaying ? 'Pausar' : 'Girar'}
              </button>
              <button
                type="button"
                onClick={stepPrev}
                aria-label="Trabajo anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C2260]/15 bg-white text-[#1C2260] hover:bg-[#FAD6EE]/50 transition-colors cursor-pointer dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/22"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                aria-label="Trabajo siguiente"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C2260]/15 bg-white text-[#1C2260] hover:bg-[#FAD6EE]/50 transition-colors cursor-pointer dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/22"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setActiveTab('carrusel')}
              className="inline-flex h-11 items-center gap-2 self-start rounded-2xl border border-[#1C2260]/15 bg-white/85 px-4 text-xs font-bold text-[#1C2260] backdrop-blur-xl hover:bg-[#1C2260] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer md:self-auto dark:border-white/20 dark:bg-white/12 dark:text-white dark:hover:bg-white/22"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#B8256E] dark:text-[#F48FC8]" aria-hidden="true" />
              Volver al carrusel giratorio
            </button>
          )}
        </motion.div>

        {/* Barra de vistas por rubro */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#1C2260]/12 bg-white/75 p-1.5 backdrop-blur-xl shadow-xs lg:justify-between lg:overflow-visible dark:border-white/20 dark:bg-white/10"
          role="tablist"
          aria-label="Explorar trabajos por rubro"
        >
          {RUBRIC_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabToggle(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer sm:text-[13px] ${
                  active
                    ? 'bg-[#1C2260] text-white shadow-sm dark:bg-[#F48FC8] dark:text-[#1C2260]'
                    : 'text-[#1C2260]/85 hover:bg-[#FAD6EE]/55 hover:text-[#1C2260] dark:text-[#DCE3FF] dark:hover:bg-white/14 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* Vista 1: Carrusel 3D rápido y fluido */}
          {activeTab === 'carrusel' && (
            <motion.div
              key="view-carrusel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 select-none touch-pan-y"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onPointerDown={(e) => {
                swipeStartX.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (swipeStartX.current === null) return;
                const dx = e.clientX - swipeStartX.current;
                swipeStartX.current = null;
                if (Math.abs(dx) > 36) {
                  if (dx < 0) stepNext();
                  else stepPrev();
                }
              }}
            >
              {currentCard && (
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#3A3558] dark:text-[#D6DFFF]">
                  <span className="font-semibold">
                    Rubro en pantalla:{' '}
                    <strong className="text-[#B8256E] dark:text-[#FFB07A]">
                      {currentCard.category}
                    </strong>
                  </span>
                  <span className="hidden sm:inline text-[#1C2260]/70 dark:text-[#BAC5F7]">
                    Deslizá horizontalmente o tocá los costados para girar
                  </span>
                </div>
              )}

              <div
                className="relative mx-auto w-full overflow-visible"
                style={{ height: `${cardHeight + 30}px` }}
              >
                {PORTFOLIO_CARDS.map((card, idx) => {
                  let relOffset = idx - activeIndex;
                  if (relOffset > halfTotal) relOffset -= total;
                  if (relOffset < -halfTotal) relOffset += total;

                  const absOffset = Math.abs(relOffset);
                  if (absOffset > 3) return null;

                  const tx = relOffset * stepX;
                  const tz = -absOffset * (isMobile ? 38 : 46);
                  const angleDeg = relOffset * angleStepDeg;
                  const scale = 1 - absOffset * 0.045;
                  const isFront = relOffset === 0;
                  const isInteractive = absOffset <= 2;

                  const cardOpacity =
                    absOffset === 0 ? 1 : absOffset === 1 ? 0.9 : absOffset === 2 ? 0.65 : 0.35;

                  return (
                    <div
                      key={card.id}
                      data-active={isFront}
                      onClick={() => {
                        if (isFront) openLightbox(PORTFOLIO_CARDS, idx);
                        else if (isInteractive) setActiveIndex(idx);
                      }}
                      role="button"
                      tabIndex={isInteractive ? 0 : -1}
                      aria-label={
                        isFront
                          ? `Ampliar foto de ${card.category}`
                          : `Girar hacia ${card.category}`
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (isFront) openLightbox(PORTFOLIO_CARDS, idx);
                          else if (isInteractive) setActiveIndex(idx);
                        }
                      }}
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: `${cardWidth}px`,
                        height: `${cardHeight}px`,
                        marginLeft: `${-cardWidth / 2}px`,
                        marginTop: `${-cardHeight / 2}px`,
                        zIndex: 40 - absOffset * 10,
                        opacity: cardOpacity,
                        pointerEvents: isInteractive ? 'auto' : 'none',
                        transform: `perspective(1450px) translate3d(${tx.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${angleDeg.toFixed(1)}deg) scale(${scale.toFixed(2)})`,
                      }}
                      className={`tcg-card-holo cursor-pointer overflow-hidden rounded-[1.75rem] border-[2.5px] bg-[#0B0F2E] shadow-[0_22px_50px_rgba(18,23,66,0.28)] dark:shadow-[0_24px_60px_rgba(5,8,25,0.72)] ${
                        isFront
                          ? 'border-[#F48FC8] ring-2 ring-[#FF9A52]/75'
                          : 'border-white/40 dark:border-white/25'
                      }`}
                    >
                      <img
                        src={card.src}
                        alt={`Trabajo real: ${card.category}`}
                        referrerPolicy="no-referrer"
                        loading={absOffset <= 1 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        className="h-full w-full object-cover"
                      />

                      <div
                        className={`absolute inset-x-0 bottom-0 z-10 border-t border-white/20 px-4 py-3 ${
                          isFront ? 'bg-[#090C24]/70 backdrop-blur-md' : 'bg-[#090C24]/82'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2.5">
                          <p className="truncate text-xs font-extrabold tracking-wider text-[#FAD6EE] uppercase">
                            {card.category}
                          </p>

                          {isFront && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-[#1C2260] shadow-sm">
                              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                              Ver
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tira de miniaturas inferior */}
              <div className="mt-5 flex items-center gap-2 rounded-2xl border border-[#1C2260]/12 bg-white/80 p-2 backdrop-blur-xl shadow-xs dark:border-white/20 dark:bg-white/10">
                <button
                  type="button"
                  onClick={() => scrollThumbs(-240)}
                  aria-label="Desplazar miniaturas a la izquierda"
                  className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1C2260]/15 bg-white text-[#1C2260] hover:bg-[#FAD6EE]/50 transition-colors cursor-pointer dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/22"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div
                  ref={thumbStripRef}
                  className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto px-1 py-0.5"
                >
                  {PORTFOLIO_CARDS.map((card, idx) => {
                    const current = idx === activeIndex;
                    return (
                      <button
                        key={card.id}
                        ref={(el) => {
                          thumbBtnRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Ver foto de ${card.category}`}
                        className={`h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                          current
                            ? 'scale-105 border-[#1C2260] opacity-100 ring-2 ring-[#F48FC8] dark:border-[#F48FC8] dark:ring-[#FF9A52]/60'
                            : 'border-white/60 opacity-65 hover:opacity-100 dark:border-white/20'
                        }`}
                      >
                        <img
                          src={card.src}
                          alt={`Miniatura ${card.category}`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => scrollThumbs(240)}
                  aria-label="Desplazar miniaturas a la derecha"
                  className="inline-flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1C2260]/15 bg-white text-[#1C2260] hover:bg-[#FAD6EE]/50 transition-colors cursor-pointer dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/22"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Vista 2: Mampostería orgánica (cada foto mantiene su proporción natural) */}
          {activeTab === 'cuadricula' && (
            <motion.div
              key="view-cuadricula"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[#1C2260]/12 bg-white/75 p-2 backdrop-blur-xl dark:border-white/20 dark:bg-white/10">
                {(
                  [
                    { id: 'todas', label: 'Todas' },
                    { id: 'gato-veggie', label: 'Gato Veggie' },
                    { id: 'sano', label: 'Sano · Libros' },
                    { id: 'inmuebles', label: 'Espacios e inmuebles' },
                    { id: 'comercios', label: 'Comercios' },
                    { id: 'cuadros', label: 'Cuadros' },
                  ] as { id: GridFilter; label: string }[]
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setGridFilter(f.id)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      gridFilter === f.id
                        ? 'bg-[#FF9A52] text-[#1C2260]'
                        : 'text-[#1C2260]/80 hover:bg-[#FAD6EE]/50 dark:text-[#D6DFFF] dark:hover:bg-white/14 dark:hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="columns-2 gap-3 sm:columns-3 lg:columns-4 sm:gap-4">
                {filteredGridCards.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => openLightbox(filteredGridCards, idx)}
                    aria-label={`Ampliar foto de ${photo.category}`}
                    className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#1C2260]/12 bg-white text-left sm:mb-4 cursor-zoom-in dark:border-white/25 dark:bg-white/5"
                  >
                    <img
                      src={photo.src}
                      alt={`Trabajo real: ${photo.category}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-[#090C24]/72 px-3 py-2">
                      <p className="truncate text-[10px] font-extrabold text-[#FAD6EE] uppercase">
                        {photo.category}
                      </p>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-0.5 text-[10px] font-bold text-[#1C2260] opacity-0 transition-opacity group-hover:opacity-100">
                        <ZoomIn className="h-3 w-3" aria-hidden="true" />
                        Ver
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Vista 3: Ficha de rubro específico al elegir pestaña */}
          {activeTab !== 'carrusel' && activeTab !== 'cuadricula' && selectedCase && (
            <motion.div
              key={`view-${selectedCase.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="glass-light mt-6 rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-7">
                  <p className="text-xs font-extrabold tracking-wide text-[#B8256E] uppercase dark:text-[#FFB07A]">
                    {selectedCase.subtitle}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-[#1C2260] dark:text-white">
                    {selectedCase.name}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm font-medium text-[#3A3558] dark:text-[#E6EBFF]">
                    {selectedCase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF9A52]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {selectedCase.quote && (
                  <blockquote className="md:col-span-5 rounded-2xl border border-[#1C2260]/12 bg-white/90 p-5 text-sm italic leading-relaxed text-[#1C2260] dark:border-white/15 dark:bg-[#0D122C]/70 dark:text-[#E6EBFF]">
                    “{selectedCase.quote}”
                  </blockquote>
                )}
              </div>

              {selectedCaseCards.length > 0 && (
                <div className="mt-6 border-t border-[#1C2260]/10 pt-6 dark:border-white/15">
                  <p className="mb-4 text-xs font-extrabold tracking-wider text-[#B8256E] uppercase dark:text-[#F48FC8]">
                    Muestra del trabajo
                  </p>
                  <div className="columns-2 gap-3 sm:columns-3 lg:columns-4 sm:gap-4">
                    {selectedCaseCards.map((photo, idx) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => openLightbox(selectedCaseCards, idx)}
                        aria-label={`Ampliar foto de ${photo.category}`}
                        className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#1C2260]/12 text-left sm:mb-4 cursor-zoom-in dark:border-white/25"
                      >
                        <img
                          src={photo.src}
                          alt={`Trabajo real: ${photo.category}`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-xl bg-white px-2.5 py-1 text-[11px] font-bold text-[#1C2260] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                          Ver
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C2260]/12 pt-5 dark:border-white/15">
          <p className="text-sm font-semibold text-[#3A3558] dark:text-[#D6DFFF]">
            Sin fotos de IA ni bancos impersonales · Trabajo real en locales reales
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-[#1C2260] px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#2A3BD1] transition-colors whitespace-nowrap dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
          >
            Quiero esto en mi local
          </a>
        </div>
      </div>

      {/* Lightbox glassmorphic */}
      {lightboxList && lightboxList[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#121742]/32 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={() => setLightboxList(null)}
        >
          <div
            className="relative inline-block max-w-[92vw]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxList[lightboxIndex].src}
              alt={`Trabajo real: ${lightboxList[lightboxIndex].category}`}
              referrerPolicy="no-referrer"
              className="block max-h-[78vh] max-w-[92vw] h-auto w-auto rounded-2xl border border-white/45 shadow-[0_24px_60px_rgba(12,15,45,0.45)]"
            />
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/35 bg-[#121742]/80 px-4 py-2 text-white backdrop-blur-2xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((i) => (i - 1 + lightboxList.length) % lightboxList.length)
              }
              aria-label="Foto anterior"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1C2260] hover:bg-[#FAD6EE] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="tabular-nums text-xs font-bold sm:text-sm">
              {String(lightboxIndex + 1).padStart(2, '0')} / {String(lightboxList.length).padStart(2, '0')} ·{' '}
              <span className="text-[#FAD6EE]">{lightboxList[lightboxIndex].category}</span>
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i + 1) % lightboxList.length)}
              aria-label="Foto siguiente"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1C2260] hover:bg-[#FAD6EE] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxList(null)}
              aria-label="Cerrar foto"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1C2260] hover:bg-[#FAD6EE] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
