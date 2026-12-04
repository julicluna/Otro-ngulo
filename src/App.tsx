import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Gift,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
  ZoomIn,
} from 'lucide-react';
import { FloatingLogo } from './components/FloatingLogo';
import { WorkTcgCarousel } from './components/WorkTcgCarousel';
import {
  getWhatsAppLink,
  PAIN_POINTS,
  SERVICE_FAQS,
  SERVICES_LIST,
  WHATSAPP_URL,
  WORK_STEPS,
} from './config/siteConfig';

const HERO_SLIDES = [
  { src: '/fotos/hero/1.jpg', alt: 'Fotografía real de interiores y comercio con luz natural' },
  { src: '/fotos/hero/2.jpg', alt: 'Fotografía gastronómica real con luz natural' },
  { src: '/fotos/hero/3.jpg', alt: 'Diseño visual para librería y catálogo real' },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [stickerZoom, setStickerZoom] = useState<{ src: string; title: string } | null>(null);

  // Estado del formulario rápido en "Tu próximo paso"
  const [contactName, setContactName] = useState('');
  const [contactRubro, setContactRubro] = useState('Comercio / local de barrio');
  const [contactGoal, setContactGoal] = useState('');
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!stickerZoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStickerZoom(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stickerZoom]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const trimmedName = contactName.trim();
  const trimmedGoal = contactGoal.trim();
  const customWhatsAppMessage = `Hola Juli, soy ${trimmedName || 'de un comercio'} (${contactRubro}). ${
    trimmedGoal
      ? `Me gustaría mejorar: ${trimmedGoal}.`
      : 'Quiero ordenar las fotos y la imagen de mi negocio.'
  }`;
  const formWhatsAppUrl = getWhatsAppLink(customWhatsAppMessage);

  const handleInquiryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedName) {
      e.preventDefault();
      setFormSent(false);
      setFormError('Escribí tu nombre o el de tu negocio para armar tu mensaje.');
      return;
    }
    setFormError('');
    setFormSent(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="no-print min-h-screen overflow-x-clip bg-[#FFF7EE] text-[#1C2260] transition-colors duration-300 dark:bg-[#090D24] dark:text-[#F4F6FF]">
        {/* NAVBAR vidrio esmerilado alineado */}
        <header className="sticky top-0 z-40 border-b border-white/60 bg-[#FFF7EE]/82 backdrop-blur-2xl shadow-[0_6px_24px_rgba(28,34,96,0.06)] transition-colors duration-300 dark:border-white/10 dark:bg-[#090D24]/88">
          <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between gap-4 px-4 sm:px-8">
            <a
              href="#inicio"
              onClick={(e) => scrollToSection(e, 'inicio')}
              className="inline-flex h-10 items-center shrink-0"
              aria-label="Otro Ángulo, ir al inicio"
            >
              <FloatingLogo />
            </a>

            <nav
              className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-bold leading-none text-[#1C2260] dark:text-[#DCE3FF]"
              aria-label="Navegación principal"
            >
              <a
                href="#trabajos"
                onClick={(e) => scrollToSection(e, 'trabajos')}
                className="py-2 hover:text-[#2A3BD1] dark:hover:text-[#F48FC8] transition-colors whitespace-nowrap shrink-0"
              >
                Mis trabajos
              </a>
              <a
                href="#servicios"
                onClick={(e) => scrollToSection(e, 'servicios')}
                className="py-2 hover:text-[#2A3BD1] dark:hover:text-[#F48FC8] transition-colors whitespace-nowrap shrink-0"
              >
                Servicios y precios
              </a>
              <a
                href="#como"
                onClick={(e) => scrollToSection(e, 'como')}
                className="py-2 hover:text-[#2A3BD1] dark:hover:text-[#F48FC8] transition-colors whitespace-nowrap shrink-0"
              >
                Así trabajo
              </a>
              <a
                href="#preguntas"
                onClick={(e) => scrollToSection(e, 'preguntas')}
                className="py-2 hover:text-[#2A3BD1] dark:hover:text-[#F48FC8] transition-colors whitespace-nowrap shrink-0"
              >
                Preguntas
              </a>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1C2260] px-4 text-xs font-bold text-white shadow-sm hover:bg-[#2A3BD1] transition-colors whitespace-nowrap shrink-0 sm:text-sm dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
              >
                Escribime
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C2260]/15 bg-white/75 text-[#1C2260] backdrop-blur-md md:hidden dark:border-white/25 dark:bg-white/10 dark:text-white cursor-pointer"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="border-t border-[#1C2260]/10 bg-[#FFF7EE]/96 px-5 py-3 backdrop-blur-2xl md:hidden dark:border-white/10 dark:bg-[#0D122C]/96"
              >
                <nav className="flex flex-col divide-y divide-[#1C2260]/10 text-sm font-bold dark:divide-white/10">
                  <a href="#trabajos" onClick={(e) => scrollToSection(e, 'trabajos')} className="py-3">
                    Mis trabajos
                  </a>
                  <a href="#servicios" onClick={(e) => scrollToSection(e, 'servicios')} className="py-3">
                    Servicios y precios
                  </a>
                  <a href="#como" onClick={(e) => scrollToSection(e, 'como')} className="py-3">
                    Así trabajo
                  </a>
                  <a href="#preguntas" onClick={(e) => scrollToSection(e, 'preguntas')} className="py-3">
                    Preguntas
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* 1. HERO: título directo con oferta concreta + subtítulo claro + contraste real Día / Noche */}
          <section
            id="inicio"
            className="relative overflow-hidden bg-gradient-to-br from-[#F48FC8] via-[#FB9FA2] to-[#FFB07A] py-12 transition-colors duration-300 sm:py-16 lg:py-20 dark:from-[#0B0F29] dark:via-[#141A46] dark:to-[#1F1A48]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-16 -top-16 h-80 w-80 rounded-full bg-white/35 blur-[85px] dark:bg-[#F48FC8]/18" />
              <div className="absolute -right-12 bottom-6 h-88 w-88 rounded-full bg-[#FFF7EE]/40 blur-[95px] dark:bg-[#FF9A52]/16" />
            </div>

            <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 items-stretch gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="flex flex-col justify-between lg:col-span-6"
              >
                <div className="pt-1">
                  <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#1C2260] sm:text-4xl lg:text-[2.7rem] dark:text-white">
                    Ordeno tu presencia digital, saco fotos reales de tu negocio y diseño tu carta, vidriera y canales de venta.
                  </h1>

                  <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#1C2260] sm:text-lg dark:text-[#DCE3FF]">
                    Que tu negocio se vea en internet tal cual es: voy a tu local, trabajo con luz natural —sin IA ni
                    fotos falsas— y te dejo todo listo para vender, con precios claros en pesos.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-xl bg-[#1C2260] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:-translate-y-0.5 hover:bg-[#2A3BD1] transition-all whitespace-nowrap shrink-0 dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
                    >
                      Quiero esto para mi local
                    </a>
                    <a
                      href="#servicios"
                      onClick={(e) => scrollToSection(e, 'servicios')}
                      className="inline-flex items-center justify-center rounded-xl border border-white/85 bg-white/65 px-6 py-3.5 text-sm font-bold text-[#1C2260] backdrop-blur-xl shadow-xs hover:-translate-y-0.5 hover:bg-white/90 transition-all whitespace-nowrap shrink-0 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                    >
                      Ver servicios y precios
                    </a>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C2260]/20 pt-4 text-xs font-bold text-[#1C2260] dark:border-white/15 dark:text-[#DCE3FF]">
                  <span>Comercios · Oficios · Inmobiliarias · Lanús y Zona Sur</span>
                  <button
                    type="button"
                    onClick={() => setDarkMode((d) => !d)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/85 bg-white/75 px-3.5 py-2 text-xs font-extrabold text-[#1C2260] backdrop-blur-xl shadow-xs hover:bg-white transition-colors cursor-pointer dark:border-[#F48FC8]/50 dark:bg-[#1C2260] dark:text-[#FAD6EE] dark:hover:bg-[#2A3BD1]"
                    aria-label={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
                  >
                    {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                    {darkMode ? 'Modo claro' : 'Modo oscuro'}
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
                className="flex lg:col-span-6"
              >
                <div className="flex min-h-[340px] w-full flex-1 rounded-[2rem] border border-white/80 bg-white/45 p-2 backdrop-blur-xl shadow-[0_24px_50px_rgba(28,34,96,0.2)] sm:min-h-[440px] lg:min-h-[520px] dark:border-white/20 dark:bg-white/10">
                  <div className="relative h-full w-full flex-1 overflow-hidden rounded-[1.5rem] bg-[#FFD9BD] dark:bg-[#121742]">
                    {HERO_SLIDES.map((slide, idx) => (
                      <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                          idx === heroSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ))}
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/25 bg-[#1C2260]/68 px-4 py-3.5 text-white backdrop-blur-xl">
                      <span className="text-xs font-bold sm:text-sm">
                        Fotos reales que sí muestran lo que hacés
                      </span>
                      <span className="tabular-nums rounded-lg bg-white/95 px-2.5 py-0.5 text-xs font-extrabold text-[#1C2260]">
                        {String(heroSlide + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 2. MIS TRABAJOS REALES (Carrusel curado 9/10+, rápido y fluido) */}
          <WorkTcgCarousel />

          {/* 2B. MIRÁ CÓMO CAMBIA: comparación empática, real y sin inventar nada */}
          <section
            id="comparacion"
            className="relative overflow-hidden bg-gradient-to-b from-[#FFF2E5] via-[#FCECF5] to-[#FFF2E5] py-16 text-[#1C2260] transition-colors duration-300 sm:py-22 dark:from-[#141A46] dark:via-[#11163B] dark:to-[#141A46] dark:text-white"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-20 top-12 h-80 w-80 rounded-full bg-[#F48FC8]/20 blur-[110px] dark:bg-[#F48FC8]/14" />
              <div className="absolute -right-20 bottom-12 h-80 w-80 rounded-full bg-[#FF9A52]/20 blur-[110px] dark:bg-[#FF9A52]/12" />
            </div>

            <div className="relative mx-auto max-w-[1100px] px-4 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
              >
                <p className="text-xs font-extrabold tracking-widest text-[#B8256E] uppercase dark:text-[#F48FC8]">
                  Mirá cómo cambia
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-5xl dark:text-white">
                  Cuando atendés todo el día, la imagen queda para después.
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#3A3558] dark:text-[#D5DCFF]">
                  No es falta de ganas: es falta de tiempo. Así cambia lo que ve quien te busca entre sacar una foto
                  apurado o usar imágenes falsas, y mostrar tu negocio tal cual es.
                </p>
              </motion.div>

              <div className="mt-8 space-y-6">
                {/* Par 1: Foto apurada vs Foto real con luz natural (misma escena real) */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className="glass-light rounded-3xl p-4 sm:p-6"
                >
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-[#1C2260] sm:text-xl dark:text-white">
                      1. Tu local cuando la sacás a las corridas vs. con luz natural
                    </h3>
                    <span className="text-xs font-semibold text-[#3A3558] dark:text-[#BAC5F7]">
                      Mismo lugar, distinta manera de mostrarlo
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="overflow-hidden rounded-2xl border border-[#1C2260]/12 bg-white/80 dark:border-white/15 dark:bg-[#0D122C]/70">
                      <div className="border-b border-[#1C2260]/10 px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#9E1B57] uppercase dark:border-white/10 dark:text-[#FF9AC8]">
                        Cuando la sacás entre cliente y cliente
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#121742]">
                        <img
                          src="/fotos/ejemplo/mal3.jpg"
                          alt="Foto oscura y movida sacada a las corridas"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="p-4 text-sm font-medium leading-relaxed text-[#3A3558] dark:text-[#D5DCFF]">
                        Oscura, movida o sin encuadre: aunque tu local esté impecable en persona, en la pantalla no se
                        llega a apreciar.
                      </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border-2 border-[#2A3BD1]/35 bg-white/95 shadow-sm dark:border-[#F48FC8]/45 dark:bg-[#192054]/85">
                      <div className="border-b border-[#2A3BD1]/15 px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#2A3BD1] uppercase dark:border-white/10 dark:text-[#FAD6EE]">
                        Con luz natural y encuadre pensado
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#121742]">
                        <img
                          src="/fotos/barberia/2.jpg"
                          alt="Mismo comercio fotografiado con luz natural y detalle real"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="p-4 text-sm font-semibold leading-relaxed text-[#1C2260] dark:text-white">
                        Se ven las texturas, el clima real del espacio y el cuidado de tu mostrador sin filtros raros.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Par 2: Foto hecha con IA vs Foto real de lo que vendés */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className="glass-light rounded-3xl p-4 sm:p-6"
                >
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-[#1C2260] sm:text-xl dark:text-white">
                      2. Imagen generada con IA vs. foto real de lo que vendés
                    </h3>
                    <span className="text-xs font-semibold text-[#3A3558] dark:text-[#BAC5F7]">
                      La diferencia que genera confianza
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="overflow-hidden rounded-2xl border border-[#1C2260]/12 bg-white/80 dark:border-white/15 dark:bg-[#0D122C]/70">
                      <div className="border-b border-[#1C2260]/10 px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#9E1B57] uppercase dark:border-white/10 dark:text-[#FF9AC8]">
                        Foto falsa o hecha con IA
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#121742]">
                        <img
                          src="/fotos/comparacion/ia.jpg"
                          alt="Ejemplo de foto generada con inteligencia artificial con letras deformadas"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <p className="p-4 text-sm font-medium leading-relaxed text-[#3A3558] dark:text-[#D5DCFF]">
                        Letras ilegibles en la carta, objetos raros y un brillo plástico que delata al instante que no es
                        tu producto.
                      </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border-2 border-[#2A3BD1]/35 bg-white/95 shadow-sm dark:border-[#F48FC8]/45 dark:bg-[#192054]/85">
                      <div className="border-b border-[#2A3BD1]/15 px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#2A3BD1] uppercase dark:border-white/10 dark:text-[#FAD6EE]">
                        Foto real de tu plato o producto
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#121742]">
                        <img
                          src="/fotos/gato-veggie/5.jpg"
                          alt="Foto real de comida casera con luz natural"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <p className="p-4 text-sm font-semibold leading-relaxed text-[#1C2260] dark:text-white">
                        Lo que el cliente ve en tu menú o en PedidosYa es exactamente lo que recibe cuando te compra.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Par 3: Cómo te encuentran en Google, WhatsApp y redes (sin datos inventados) */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, ease: EASE_OUT }}
                  className="glass-light rounded-3xl p-4 sm:p-6"
                >
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-[#1C2260] sm:text-xl dark:text-white">
                      3. Cómo te ve alguien que te busca en Google o redes
                    </h3>
                    <span className="text-xs font-semibold text-[#3A3558] dark:text-[#BAC5F7]">
                      Orden claro para que te escriban sin dudar
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Sin tiempo para ordenarlo */}
                    <div className="flex flex-col justify-between rounded-2xl border border-[#1C2260]/12 bg-white/80 p-5 dark:border-white/15 dark:bg-[#0D122C]/70">
                      <div>
                        <p className="text-xs font-extrabold tracking-wide text-[#9E1B57] uppercase dark:text-[#FF9AC8]">
                          Sin tiempo para ordenarlo
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <img
                            src="/fotos/ejemplo/mal2.jpg"
                            alt="Miniatura oscura de perfil sin ordenar"
                            loading="lazy"
                            decoding="async"
                            className="h-14 w-20 shrink-0 rounded-xl object-cover"
                          />
                          <div>
                            <p className="text-base font-extrabold text-[#1C2260] dark:text-white">Tu negocio</p>
                            <p className="text-xs text-[#3A3558] dark:text-[#BAC5F7]">
                              Rubro poco claro · Sin horarios a la vista
                            </p>
                          </div>
                        </div>
                        <ul className="mt-4 space-y-1.5 text-sm text-[#3A3558] dark:text-[#D5DCFF]">
                          <li>• Fotos viejas o sacadas a las corridas</li>
                          <li>• Carta o precios perdidos en historias viejas</li>
                          <li>• El cliente no sabe si estás abierto y pasa al siguiente</li>
                        </ul>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-[#1C2260]/10 pt-3 text-xs font-bold text-[#3A3558]/70 dark:border-white/10 dark:text-[#BAC5F7]/70">
                        <span className="rounded-lg border border-[#1C2260]/15 px-3 py-1 dark:border-white/15">
                          Solo teléfono
                        </span>
                      </div>
                    </div>

                    {/* Ordenado con Otro Ángulo */}
                    <div className="flex flex-col justify-between rounded-2xl border-2 border-[#2A3BD1]/35 bg-white/95 p-5 shadow-sm dark:border-[#F48FC8]/45 dark:bg-[#192054]/85">
                      <div>
                        <p className="text-xs font-extrabold tracking-wide text-[#2A3BD1] uppercase dark:text-[#FAD6EE]">
                          Cuando ordeno tu presencia digital
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="grid shrink-0 grid-cols-2 gap-1">
                            <img
                              src="/fotos/barberia/8.jpg"
                              alt="Foto real del mostrador del comercio"
                              loading="lazy"
                              decoding="async"
                              className="h-14 w-12 rounded-l-xl object-cover"
                            />
                            <img
                              src="/fotos/gato-veggie/6.jpg"
                              alt="Foto real de producto"
                              loading="lazy"
                              decoding="async"
                              className="h-14 w-12 rounded-r-xl object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-base font-extrabold text-[#1C2260] dark:text-white">
                              Tu negocio · Tu rubro
                            </p>
                            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#2A3BD1] dark:text-[#FFB07A]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                Horarios claros
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                                Dirección exacta
                              </span>
                            </p>
                          </div>
                        </div>
                        <ul className="mt-4 space-y-1.5 text-sm font-medium text-[#1C2260] dark:text-[#EEF2FF]">
                          <li>• Fotos reales de tu local y de lo que ofrecés</li>
                          <li>• Carta, lista de precios o catálogo fácil de leer</li>
                          <li>• Guía simple para mantener todo al día sin depender de nadie</li>
                        </ul>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-[#1C2260]/10 pt-3 text-xs font-extrabold dark:border-white/10">
                        <span className="rounded-lg bg-[#1C2260] px-3 py-1 text-white dark:bg-[#F48FC8] dark:text-[#1C2260]">
                          WhatsApp directo
                        </span>
                        <span className="rounded-lg border border-[#1C2260]/20 px-3 py-1 text-[#1C2260] dark:border-white/25 dark:text-white">
                          Cómo llegar
                        </span>
                        <span className="rounded-lg border border-[#1C2260]/20 px-3 py-1 text-[#1C2260] dark:border-white/25 dark:text-white">
                          Ver carta o precios
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm font-bold text-[#1C2260] dark:text-[#FAD6EE]">
                  ¿Te pasó alguna de estas tres cosas por falta de tiempo?
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-[#1C2260] px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#2A3BD1] transition-colors whitespace-nowrap dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
                >
                  Ordenemos tu imagen por WhatsApp
                </a>
              </div>
            </div>
          </section>

          {/* 3. PROMOS Y SERVICIOS */}
          <section
            id="servicios"
            className="relative overflow-hidden bg-gradient-to-b from-[#FFF2E5] via-[#FFF7EE] to-[#FFE7D4] py-16 transition-colors duration-300 sm:py-22 dark:from-[#141A46] dark:via-[#0E1330] dark:to-[#131A41]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 top-16 h-96 w-96 rounded-full bg-[#F48FC8]/24 blur-[120px] dark:bg-[#F48FC8]/15" />
              <div className="absolute -left-20 bottom-12 h-88 w-88 rounded-full bg-[#FF9A52]/22 blur-[110px] dark:bg-[#FF9A52]/12" />
            </div>

            <div className="relative mx-auto max-w-[1100px] px-4 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
              >
                <p className="text-xs font-extrabold tracking-widest text-[#1C2260] uppercase dark:text-[#FAD6EE]">
                  Promos y servicios disponibles
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-5xl dark:text-white">
                  Elegí lo que necesitás.
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C2260]/90 dark:text-[#D5DCFF]">
                  Precios claros en pesos argentinos, sin abonos mensuales. Tocá cualquiera para consultarme directo por WhatsApp.
                </p>
              </motion.div>

              {/* Vitrina Promos */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="mt-8 rounded-3xl border border-white/25 bg-[#121742]/92 p-5 backdrop-blur-2xl shadow-[0_24px_55px_rgba(18,23,66,0.26)] sm:p-7 dark:border-white/15 dark:bg-[#192054]/85"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold tracking-widest text-[#F48FC8] uppercase">
                    Promos listas para reservar · Ahorrás $15.000
                  </span>
                  <span className="text-xs font-semibold text-[#D6DFFF]">
                    Tocá un combo para pedirlo por WhatsApp
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <motion.a
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    href={getWhatsAppLink('Hola Juli, quiero reservar el combo de $120.000 (25 fotos reales + 10 publicaciones listas para subir).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border-2 border-[#FAD6EE]/90 bg-[#F48FC8]/92 p-6 text-[#1C2260] backdrop-blur-xl shadow-[0_0_28px_rgba(244,143,200,0.4)] hover:shadow-[0_0_42px_rgba(244,143,200,0.68)] sm:p-7"
                  >
                    <div>
                      <span className="inline-block rounded-lg bg-[#1C2260] px-3 py-1 text-xs font-extrabold text-white">
                        COMBO PARA VENDER EN APPS
                      </span>
                      <h3 className="mt-3 text-2xl font-extrabold leading-snug text-[#1C2260]">
                        Fotos reales de tus productos + publicaciones armadas para subir
                      </h3>
                      <ul className="mt-3 space-y-1.5 text-sm font-semibold text-[#1C2260]">
                        <li>• Voy a tu local y saco 25 fotos reales con luz natural de lo que vendés</li>
                        <li>
                          • Te entrego 10 publicaciones ya armadas (título, descripción y foto) listas para cargar en
                          Mercado Libre, PedidosYa o Rappi
                        </li>
                      </ul>
                    </div>
                    <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-[#1C2260]/20 pt-4">
                      <div>
                        <p className="tabular-nums text-3xl font-extrabold text-[#1C2260] sm:text-4xl">$120.000</p>
                        <p className="mt-1 text-xs font-bold text-[#1C2260]">
                          Ahorrás $15.000 frente a contratarlo por separado
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C2260] px-4 py-2 text-xs font-extrabold text-white transition-transform group-hover:translate-x-0.5">
                        Pedir combo
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </motion.a>

                  <motion.a
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    href={getWhatsAppLink('Hola Juli, quiero reservar la Promo Identidad ($180.000).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border-2 border-[#FF9A52] bg-[#1C2260]/90 p-6 text-white backdrop-blur-xl shadow-[0_0_28px_rgba(255,154,82,0.34)] hover:shadow-[0_0_42px_rgba(255,154,82,0.6)] sm:p-7"
                  >
                    <div>
                      <span className="inline-block rounded-lg bg-[#FF9A52] px-3 py-1 text-xs font-extrabold text-[#1C2260]">
                        PROMO IDENTIDAD
                      </span>
                      <h3 className="mt-3 text-2xl font-extrabold text-white">
                        Todo en un combo cerrado
                      </h3>
                      <ul className="mt-3 space-y-1.5 text-sm text-[#EEF2FF]">
                        <li>• 25 fotos con luz natural</li>
                        <li>• Guía de canales (PDF)</li>
                        <li>• 10 publicaciones para Mercado Libre, PedidosYa o Rappi</li>
                        <li>• Carta, menú o lista de precios</li>
                      </ul>
                    </div>
                    <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-white/20 pt-4">
                      <div>
                        <p className="tabular-nums text-3xl font-extrabold text-white sm:text-4xl">$180.000</p>
                        <p className="mt-1 text-xs font-semibold text-[#FAD6EE]">
                          Ahorrás $15.000 frente a comprar por separado
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF9A52] px-4 py-2 text-xs font-extrabold text-[#1C2260] transition-transform group-hover:translate-x-0.5">
                        Pedir promo
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </motion.a>
                </div>
              </motion.div>

              {/* 8 servicios individuales */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES_LIST.map((service, idx) => (
                  <motion.a
                    key={service.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.34, delay: (idx % 4) * 0.04, ease: EASE_OUT }}
                    href={getWhatsAppLink(`Hola Juli, me interesa consultar por "${service.title}" (${service.price}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-light group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 hover:border-[#F48FC8] hover:shadow-[0_0_28px_rgba(244,143,200,0.45)] dark:hover:border-[#FF9A52] dark:hover:shadow-[0_0_28px_rgba(255,154,82,0.34)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2A3BD1] via-[#F48FC8] to-[#FF9A52]"
                    />
                    <div className="pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold tracking-wide text-[#2A3BD1] uppercase dark:text-[#FAD6EE]">
                          Disponible
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#2A3BD1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#F48FC8]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-2.5 text-lg font-extrabold text-[#1C2260] dark:text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3A3558] dark:text-[#D5DCFF]">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#1C2260]/10 pt-3 dark:border-white/10">
                      <div>
                        <span className="tabular-nums text-xl font-extrabold text-[#1C2260] dark:text-[#F48FC8]">
                          {service.price}
                        </span>
                        {service.priceDetail && (
                          <span className="block text-xs font-semibold text-[#1C2260]/80 dark:text-[#BAC5F7]">
                            {service.priceDetail}
                          </span>
                        )}
                      </div>
                      <span className="rounded-lg bg-[#1C2260] px-2.5 py-1 text-[11px] font-extrabold text-white transition-colors group-hover:bg-[#2A3BD1] dark:bg-[#2A3BD1] dark:group-hover:bg-[#F48FC8] dark:group-hover:text-[#1C2260]">
                        Consultar
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Próximamente: página web */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="glass-light mt-6 flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F48FC8] to-[#FF9A52] text-[#1C2260] shadow-xs">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-widest text-[#2A3BD1] uppercase dark:text-[#F48FC8]">
                      Próximamente
                    </p>
                    <h3 className="mt-0.5 text-lg font-extrabold text-[#1C2260] dark:text-white">
                      Diseño de página web de una sola pantalla con dominio incluido
                    </h3>
                    <p className="mt-1 text-sm text-[#3A3558] dark:text-[#D5DCFF]">
                      Estoy terminando de definir las condiciones y detalles para ofrecer páginas como esta para tu comercio u oficio.
                    </p>
                  </div>
                </div>
                <a
                  href={getWhatsAppLink('Hola Juli, avisame cuando habilites el servicio de página web con dominio incluido.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#1C2260]/20 bg-white/80 px-4 py-2.5 text-xs font-extrabold text-[#1C2260] backdrop-blur-md hover:bg-[#1C2260] hover:text-white transition-colors whitespace-nowrap dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-[#F48FC8] dark:hover:text-[#1C2260]"
                >
                  Avisame cuando salga
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </motion.div>

              {/* Regalo con 2 ejemplos reales de planchas A4 */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="glass-light mt-5 rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAD6EE] text-[#1C2260]">
                      <Gift className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-[#1C2260] dark:text-white">
                        Regalo con cualquier servicio:
                      </p>
                      <p className="mt-0.5 text-sm text-[#3A3558] dark:text-[#D5DCFF]">
                        Una hoja A4 personalizada con stickers de tu local para imprimir y recortar en papel autoadhesivo.
                        Mirá dos ejemplos reales que diseñé (tocá para agrandar):
                      </p>
                    </div>
                  </div>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#2A3BD1] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1E2CB0] transition-colors whitespace-nowrap dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
                  >
                    Consultar por WhatsApp
                  </a>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    {
                      src: '/assets/aistudio/image_ca1deafd.png',
                      title: 'Ejemplo 1 · Panadería de barrio',
                      desc: 'Ilustraciones personalizadas para pegar en bolsas, cajas o mostrador.',
                    },
                    {
                      src: '/assets/aistudio/image_20fc4647.png',
                      title: 'Ejemplo 2 · Librería / Club de lectura',
                      desc: 'Plancha A4 completa lista para imprimir en papel autoadhesivo y recortar.',
                    },
                  ].map((sticker) => (
                    <button
                      key={sticker.src}
                      type="button"
                      onClick={() => setStickerZoom({ src: sticker.src, title: sticker.title })}
                      className="group flex items-center gap-4 rounded-2xl border border-[#1C2260]/12 bg-white/85 p-3 text-left transition-all hover:border-[#F48FC8] hover:shadow-md cursor-zoom-in dark:border-white/15 dark:bg-[#0D122C]/70 dark:hover:border-[#F48FC8]"
                    >
                      <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-[#1C2260]/12 bg-white p-1.5 shadow-xs">
                        <img
                          src={sticker.src}
                          alt={sticker.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-1 bottom-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#1C2260]/85 text-white opacity-0 transition-opacity group-hover:opacity-100">
                          <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[#1C2260] dark:text-white">{sticker.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#3A3558] dark:text-[#D5DCFF]">
                          {sticker.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* 4. ASÍ TRABAJO */}
          <section
            id="como"
            className="relative overflow-hidden bg-gradient-to-b from-[#FFE7D4] via-[#FFB27A] to-[#FF9A52] py-16 text-[#1C2260] transition-colors duration-300 sm:py-22 dark:from-[#131A41] dark:via-[#171E4A] dark:to-[#0F1536] dark:text-white"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute left-1/4 top-10 h-80 w-80 rounded-full bg-white/30 blur-[100px] dark:bg-[#FF9A52]/12" />
            </div>

            <div className="relative mx-auto max-w-[1100px] px-4 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
              >
                <p className="text-xs font-extrabold tracking-widest text-[#1C2260] uppercase dark:text-[#FFB07A]">
                  Así trabajo
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-5xl dark:text-white">
                  Cuatro pasos, sin vueltas.
                </h2>
              </motion.div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {WORK_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.36, delay: idx * 0.05, ease: EASE_OUT }}
                    className="rounded-2xl border border-white/80 bg-white/78 p-6 backdrop-blur-2xl shadow-[0_18px_38px_rgba(28,34,96,0.14)] dark:border-white/15 dark:bg-[#1C2459]/78 dark:shadow-[0_18px_38px_rgba(5,8,25,0.45)]"
                  >
                    <span className="tabular-nums block text-4xl font-extrabold leading-none text-[#1C2260] dark:text-[#F48FC8]">
                      {step.number}
                    </span>
                    <h3 className="mt-3 text-lg font-extrabold text-[#1C2260] dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3A3558] dark:text-[#D5DCFF]">
                      {step.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="mt-10 rounded-3xl border border-white/80 bg-white/82 p-6 backdrop-blur-2xl shadow-[0_18px_40px_rgba(28,34,96,0.12)] sm:p-8 dark:border-white/15 dark:bg-[#1C2459]/78"
              >
                <h3 className="text-xl font-extrabold text-[#1C2260] dark:text-white">Condiciones claras</h3>
                <ul className="mt-3 space-y-2 text-sm font-medium text-[#1C2260] sm:text-base dark:text-[#DCE3FF]">
                  <li>• Lo acordado se entrega tal cual. Lo extra se presupuesta aparte.</li>
                  <li>• No muestro caras de clientes ni de tu equipo, salvo que me lo pidas con su consentimiento.</li>
                  <li>• No necesito tus contraseñas ni manejo tus redes.</li>
                </ul>
              </motion.div>
            </div>
          </section>

          {/* 5. TE ENTIENDO (claro luminoso vs oscuro nocturno bien diferenciado) */}
          <section
            id="problema"
            className="relative overflow-hidden bg-gradient-to-b from-[#FFF7EE] via-[#FCECF5] to-[#FAD6EE] py-16 text-[#1C2260] transition-colors duration-300 sm:py-22 dark:from-[#0E1334] dark:via-[#151B47] dark:to-[#1B1D4E] dark:text-white"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#F48FC8]/22 blur-[110px]" />
              <div className="absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-[#FF9A52]/20 blur-[110px]" />
            </div>

            <div className="relative mx-auto max-w-[1100px] px-4 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
              >
                <p className="text-xs font-extrabold tracking-widest text-[#B8256E] uppercase dark:text-[#FAD6EE]">
                  Te entiendo
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-5xl dark:text-white">
                  Tu negocio puede ser buenísimo. ¿Se nota cuando alguien lo busca?
                </h2>
              </motion.div>

              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                {PAIN_POINTS.map((pain, idx) => (
                  <motion.article
                    key={pain.kicker}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.36, delay: (idx % 2) * 0.05, ease: EASE_OUT }}
                    className="rounded-2xl border border-white/85 bg-white/88 p-6 text-[#1C2260] backdrop-blur-2xl shadow-[0_16px_36px_rgba(28,34,96,0.08)] sm:p-7 dark:border-white/15 dark:bg-[#1D255B]/75 dark:text-white dark:shadow-[0_18px_40px_rgba(8,11,36,0.34)]"
                  >
                    <p className="text-xs font-extrabold tracking-wider text-[#B8256E] uppercase dark:text-[#F48FC8]">
                      {pain.kicker}
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-[#1C2260] sm:text-2xl dark:text-white">
                      {pain.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#3A3558] dark:text-[#D5DCFF]">
                      {pain.text}
                    </p>
                  </motion.article>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="mt-8 rounded-2xl border border-white/60 bg-gradient-to-r from-[#F48FC8] to-[#FFB07A] px-6 py-6 text-[#1C2260] shadow-[0_14px_32px_rgba(28,34,96,0.12)] sm:px-7"
              >
                <p className="text-lg font-extrabold leading-snug sm:text-xl">
                  No necesitás ser fotógrafo ni entender de plataformas. Necesitás que alguien lo ordene por vos.
                </p>
              </motion.div>
            </div>
          </section>

          {/* 6. PREGUNTAS DEL SERVICIO */}
          <section
            id="preguntas"
            className="relative overflow-hidden bg-gradient-to-b from-[#FAD6EE] via-[#FCE4F2] to-[#FCD4EA] py-16 text-[#1C2260] transition-colors duration-300 sm:py-22 dark:from-[#1B1D4E] dark:via-[#141A42] dark:to-[#0E1332] dark:text-white"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute right-10 top-10 h-72 w-72 rounded-full bg-white/45 blur-[95px] dark:bg-[#F48FC8]/14" />
            </div>

            <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 gap-8 px-4 sm:px-8 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
                className="lg:col-span-5"
              >
                <p className="text-xs font-extrabold tracking-widest text-[#1C2260] uppercase dark:text-[#F48FC8]">
                  Preguntas del servicio
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-4xl dark:text-white">
                  Todo claro antes de arrancar.
                </h2>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center rounded-xl border border-white/85 bg-white/80 px-5 py-3 text-sm font-bold text-[#1C2260] backdrop-blur-xl shadow-xs hover:bg-[#1C2260] hover:text-white transition-colors dark:border-[#F48FC8]/40 dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
                >
                  Hacerme una consulta
                </a>
              </motion.div>

              <div className="space-y-3 lg:col-span-7">
                {SERVICE_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-white/85 bg-white/78 px-5 py-4 backdrop-blur-2xl shadow-xs dark:border-white/15 dark:bg-[#1B2254]/80"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left text-base font-bold text-[#1C2260] cursor-pointer dark:text-white"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18, ease: EASE_OUT }}
                            className="mt-2.5 text-sm leading-relaxed text-[#1C2260]/90 dark:text-[#D5DCFF]"
                          >
                            {faq.a}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 7. QUIÉN SOY: foto real con cámara, a sangre completa sin marco gigante */}
          <section
            id="quien"
            className="relative overflow-hidden bg-gradient-to-br from-[#FCD4EA] via-[#FFE9DE] to-[#FFD5B4] py-16 transition-colors duration-300 sm:py-22 dark:from-[#0E1332] dark:via-[#161945] dark:to-[#221A44]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-12 top-12 h-80 w-80 rounded-full bg-[#F48FC8]/40 blur-[95px] dark:bg-[#F48FC8]/18" />
              <div className="absolute -right-12 bottom-10 h-88 w-88 rounded-full bg-[#FF9A52]/35 blur-[100px] dark:bg-[#FF9A52]/16" />
            </div>

            <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 items-stretch gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
                className="flex lg:col-span-6"
              >
                <div className="relative min-h-[420px] w-full flex-1 overflow-hidden rounded-[2rem] border border-white/80 shadow-[0_24px_55px_rgba(28,34,96,0.18)] sm:min-h-[500px] lg:min-h-full dark:border-white/20">
                  <img
                    src="/assets/aistudio/image_391a49eb.png"
                    alt="Julieta Luna con su cámara Nikon, de Otro Ángulo"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_22%]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/25 bg-[#1C2260]/72 px-5 py-3.5 text-white backdrop-blur-xl">
                    <span className="text-xs font-extrabold sm:text-sm">Julieta Luna</span>
                    <span className="rounded-lg bg-gradient-to-r from-[#F48FC8] to-[#FF9A52] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1C2260]">
                      Lanús · Zona Sur
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
                className="flex lg:col-span-6"
              >
                <div className="glass-light flex w-full flex-1 flex-col justify-between rounded-[2rem] p-7 sm:p-10">
                  <div>
                    <span className="inline-block rounded-lg bg-gradient-to-r from-[#F48FC8] to-[#FF9A52] px-3 py-1 text-xs font-extrabold tracking-widest text-[#1C2260] uppercase">
                      Quién soy
                    </span>
                    <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-4xl lg:text-[2.55rem] dark:text-white">
                      Soy Julieta Luna. Y veo lo bueno de tu negocio.
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-[#3A3558] sm:text-lg dark:text-[#D5DCFF]">
                      Trabajo sola y de manera personalizada para ayudar a las marcas a mostrarse mejor y estar más cerca
                      de sus clientes. No vengo a criticar lo que ya hacés: veo lo que funciona y le subo el valor visual
                      y estético, para que por fuera se vea tan bueno como es por dentro.
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#1C2260]/12 pt-5 dark:border-white/15">
                    <p className="text-sm font-bold text-[#1C2260] dark:text-[#FAD6EE]">
                      Fotógrafa · Diseñadora web · Diseñadora de vidrieras · Asesora de imagen · Pintora
                    </p>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#1C2260] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#2A3BD1] transition-all dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
                    >
                      Charlá conmigo sobre tu negocio
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 8. TU PRÓXIMO PASO: formulario legible en Día y Noche */}
          <section
            id="contacto"
            className="relative overflow-hidden bg-gradient-to-br from-[#F48FC8] via-[#FB9FA2] to-[#FFB07A] py-16 text-[#1C2260] transition-colors duration-300 sm:py-22 dark:from-[#15173D] dark:via-[#1D1947] dark:to-[#241B46] dark:text-white"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-16 top-10 h-80 w-80 rounded-full bg-white/35 blur-[95px] dark:bg-[#F48FC8]/18" />
            </div>

            <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <p className="text-xs font-extrabold tracking-widest text-[#1C2260] uppercase dark:text-[#F48FC8]">
                  Tu próximo paso
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1C2260] sm:text-5xl dark:text-white">
                  Mostrame tu negocio y veo cómo hacerlo lucir.
                </h2>
                <p className="mt-3 max-w-xl text-base font-medium text-[#1C2260] dark:text-[#DCE3FF]">
                  Contame qué vendés y qué te gustaría mejorar. Te respondo sin vueltas y paso por tu local.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[#1C2260] px-6 py-4 text-sm font-extrabold text-white shadow-md hover:-translate-y-0.5 hover:bg-[#2A3BD1] transition-all dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
                  >
                    Escribir directo por WhatsApp
                  </a>
                  <a
                    href="#servicios"
                    onClick={(e) => scrollToSection(e, 'servicios')}
                    className="inline-flex items-center justify-center rounded-xl border border-white/85 bg-white/65 px-5 py-3.5 text-sm font-bold text-[#1C2260] backdrop-blur-xl hover:bg-white transition-colors dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  >
                    Ver precios y promos
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
                className="lg:col-span-6"
              >
                <div className="rounded-3xl border border-white/90 bg-white/92 p-6 text-[#1C2260] backdrop-blur-2xl shadow-[0_24px_50px_rgba(28,34,96,0.18)] sm:p-7 dark:border-white/20 dark:bg-[#12183E]/92 dark:text-white">
                  <h3 className="text-xl font-extrabold text-[#1C2260] dark:text-white">
                    Armá tu consulta en 20 segundos
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#3A3558] dark:text-[#C4CFF7]">
                    Completá estos datos y se abre WhatsApp con el mensaje listo para mandarme.
                  </p>

                  <div className="mt-4 space-y-3.5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#1C2260] dark:text-[#FAD6EE]">
                        Tu nombre y el de tu negocio
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => {
                          setContactName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="Ej: Martín, de Panadería El Sol"
                        className="mt-1.5 w-full rounded-xl border border-[#1C2260]/25 bg-white px-3.5 py-2.5 text-sm font-medium text-[#1C2260] placeholder:text-[#1C2260]/45 focus:border-[#2A3BD1] focus:outline-none dark:border-white/20 dark:bg-[#0B102E] dark:text-white dark:placeholder:text-white/45 dark:focus:border-[#F48FC8]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-rubro" className="block text-xs font-bold text-[#1C2260] dark:text-[#FAD6EE]">
                        Rubro
                      </label>
                      <select
                        id="contact-rubro"
                        value={contactRubro}
                        onChange={(e) => setContactRubro(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1C2260]/25 bg-white px-3.5 py-2.5 text-sm font-medium text-[#1C2260] focus:border-[#2A3BD1] focus:outline-none dark:border-white/20 dark:bg-[#0B102E] dark:text-white dark:focus:border-[#F48FC8]"
                      >
                        <option value="Comercio / local de barrio">Comercio / local de barrio</option>
                        <option value="Gastronomía / bar / delivery">Gastronomía / bar / delivery</option>
                        <option value="Oficio / servicios">Oficio / servicios</option>
                        <option value="Inmobiliaria / salón / club">Inmobiliaria / salón / club</option>
                        <option value="Ferretería / tienda con catálogo">Ferretería / tienda con catálogo</option>
                        <option value="Emprendimiento / otro">Emprendimiento / otro</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-goal" className="block text-xs font-bold text-[#1C2260] dark:text-[#FAD6EE]">
                        ¿Qué te gustaría mejorar primero?
                      </label>
                      <textarea
                        id="contact-goal"
                        rows={2}
                        value={contactGoal}
                        onChange={(e) => setContactGoal(e.target.value)}
                        placeholder="Ej: fotos de los platos, carta para WhatsApp o combo con publicaciones"
                        className="mt-1.5 w-full resize-none rounded-xl border border-[#1C2260]/25 bg-white px-3.5 py-2.5 text-sm font-medium text-[#1C2260] placeholder:text-[#1C2260]/45 focus:border-[#2A3BD1] focus:outline-none dark:border-white/20 dark:bg-[#0B102E] dark:text-white dark:placeholder:text-white/45 dark:focus:border-[#F48FC8]"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-bold text-[#9E1B57] dark:text-[#FF9AC8]">
                        {formError}
                      </p>
                    )}

                    {formSent && (
                      <p className="flex items-center gap-1.5 rounded-xl border border-[#2A3BD1]/20 bg-[#FFF7EE] px-3 py-2 text-xs font-bold text-[#1C2260] dark:border-[#F48FC8]/30 dark:bg-[#1C2459] dark:text-white">
                        <CheckCircle2 className="h-4 w-4 text-[#2A3BD1] dark:text-[#F48FC8]" aria-hidden="true" />
                        ¡Listo! Se abrió WhatsApp con tu mensaje armado.
                      </p>
                    )}

                    <a
                      href={formWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleInquiryClick}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1C2260] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#2A3BD1] transition-colors dark:bg-[#F48FC8] dark:text-[#1C2260] dark:hover:bg-[#FAD6EE]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Enviar consulta por WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="bg-[#1C2260] px-4 py-8 text-center text-sm text-white sm:px-8 dark:bg-[#070A1D]">
          <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <FloatingLogo inverted />
              <p className="text-xs text-[#DCE3FF]">
                Julieta Luna · Fotografía real y presencia digital para negocios reales · Lanús y zona sur
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="glass-dark inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              {darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            </button>
          </div>
        </footer>

        {/* Lightbox para planchas A4 de stickers */}
        {stickerZoom && (
          <div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#121742]/45 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={stickerZoom.title}
            onClick={() => setStickerZoom(null)}
          >
            <div
              className="relative max-w-[92vw] rounded-2xl bg-white p-3 shadow-[0_24px_60px_rgba(12,15,45,0.45)]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={stickerZoom.src}
                alt={stickerZoom.title}
                className="block max-h-[78vh] max-w-[88vw] h-auto w-auto rounded-xl object-contain"
              />
            </div>
            <div
              className="flex items-center gap-3 rounded-2xl border border-white/35 bg-[#121742]/85 px-4 py-2 text-white backdrop-blur-2xl shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs font-bold sm:text-sm">{stickerZoom.title}</span>
              <button
                type="button"
                onClick={() => setStickerZoom(null)}
                aria-label="Cerrar vista ampliada"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1C2260] hover:bg-[#FAD6EE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
