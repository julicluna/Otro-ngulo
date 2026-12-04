import React, { useEffect, useState } from 'react';
import { BookOpen, CheckSquare, FileText, Printer, SlidersHorizontal, X } from 'lucide-react';

export type ManualKind = 'marca' | 'canales';

interface ManualsStudioModalProps {
  initialManual: ManualKind | null;
  onClose: () => void;
}

interface BrandTemplateState {
  mode: 'ejemplo' | 'plantilla';
  businessName: string;
  rubro: string;
  essence: string;
  headingFont: string;
  bodyFont: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

const EXAMPLE_BRAND: BrandTemplateState = {
  mode: 'ejemplo',
  businessName: 'Otro Ángulo',
  rubro: 'Fotografía real, diseño visual y orden digital para negocios',
  essence: 'Cercano, amable, claro y directo. Sin chamuyo ni fotos falsas.',
  headingFont: 'Letra de títulos propia de la marca (en este ejemplo: Tan Astoria / Lexend)',
  bodyFont: 'Letra de lectura propia de la marca (en este ejemplo: Lexend 400–600)',
  primaryColor: '#1C2260',
  secondaryColor: '#FFF7EE',
  accentColor: '#F48FC8',
};

const CLIENT_TEMPLATE: BrandTemplateState = {
  mode: 'plantilla',
  businessName: 'Tu Negocio (Completar)',
  rubro: 'Comercio / Oficio / Inmobiliaria',
  essence: 'Profesional, cercano, confiable y fácil de entender a primera vista.',
  headingFont: 'Tipografía elegida para TU marca (Títulos y carteles)',
  bodyFont: 'Tipografía elegida para TU marca (Listas, precios y textos)',
  primaryColor: '#1C2260',
  secondaryColor: '#F7F8FC',
  accentColor: '#FF9A52',
};

function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '28, 34, 96';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return '28, 34, 96';
  return `${r}, ${g}, ${b}`;
}

export const ManualsStudioModal: React.FC<ManualsStudioModalProps> = ({
  initialManual,
  onClose,
}) => {
  const [activeManual, setActiveManual] = useState<ManualKind>(initialManual ?? 'marca');
  const [brand, setBrand] = useState<BrandTemplateState>(EXAMPLE_BRAND);
  const [showEditor, setShowEditor] = useState(false);

  useEffect(() => {
    if (initialManual) setActiveManual(initialManual);
  }, [initialManual]);

  useEffect(() => {
    if (!initialManual) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [initialManual, onClose]);

  if (!initialManual) return null;

  const isBrand = activeManual === 'marca';
  const isExampleOtroAngulo = brand.mode === 'ejemplo';

  return (
    <div
      className="print-manual-root fixed inset-0 z-50 overflow-y-auto bg-[#0E1330]/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Muestra completa de manuales entregables"
    >
      {/* Barra superior fija (no se imprime) */}
      <div className="no-print sticky top-0 z-30 border-b border-white/15 bg-[#1C2260] px-4 py-3 text-white shadow-md sm:px-8">
        <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveManual('marca')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                isBrand
                  ? 'bg-[#F48FC8] text-[#1C2260]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Manual de Marca
            </button>
            <button
              type="button"
              onClick={() => setActiveManual('canales')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                !isBrand
                  ? 'bg-[#FF9A52] text-[#1C2260]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Guía de Canales
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isBrand && (
              <button
                type="button"
                onClick={() => setShowEditor((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/20 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                {showEditor ? 'Ocultar editor' : 'Personalizar plantilla'}
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#1C2260] hover:bg-[#FFF7EE] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Imprimir / Guardar PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista de manual"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 text-white hover:bg-white/15 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Panel personalizable para usar el Manual de Marca como plantilla para cualquier cliente */}
        {isBrand && showEditor && (
          <div className="mx-auto mt-3 max-w-[960px] rounded-xl border border-white/15 bg-[#121742] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#FAD6EE]">
                Cambiá entre el ejemplo completo de Otro Ángulo o la plantilla con los datos y la tipografía elegida para cada cliente:
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBrand(EXAMPLE_BRAND)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    brand.mode === 'ejemplo'
                      ? 'bg-[#F48FC8] text-[#1C2260]'
                      : 'bg-white/10 text-white'
                  }`}
                >
                  Ejemplo: Otro Ángulo
                </button>
                <button
                  type="button"
                  onClick={() => setBrand(CLIENT_TEMPLATE)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    brand.mode === 'plantilla'
                      ? 'bg-[#FF9A52] text-[#1C2260]'
                      : 'bg-white/10 text-white'
                  }`}
                >
                  Plantilla para cliente
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block text-xs">
                <span className="font-bold text-[#DCE3FF]">Nombre del negocio</span>
                <input
                  type="text"
                  value={brand.businessName}
                  onChange={(e) => setBrand({ ...brand, businessName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white"
                />
              </label>
              <label className="block text-xs">
                <span className="font-bold text-[#DCE3FF]">Tipografía de títulos (su marca)</span>
                <input
                  type="text"
                  value={brand.headingFont}
                  onChange={(e) => setBrand({ ...brand, headingFont: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white"
                />
              </label>
              <label className="block text-xs">
                <span className="font-bold text-[#DCE3FF]">Tipografía de textos y precios</span>
                <input
                  type="text"
                  value={brand.bodyFont}
                  onChange={(e) => setBrand({ ...brand, bodyFont: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white"
                />
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <label className="block">
                  <span className="font-bold text-[#DCE3FF]">Principal</span>
                  <input
                    type="color"
                    value={brand.primaryColor}
                    onChange={(e) => setBrand({ ...brand, primaryColor: e.target.value })}
                    className="mt-1 h-8 w-full cursor-pointer rounded border border-white/20 bg-transparent"
                  />
                </label>
                <label className="block">
                  <span className="font-bold text-[#DCE3FF]">Fondo</span>
                  <input
                    type="color"
                    value={brand.secondaryColor}
                    onChange={(e) => setBrand({ ...brand, secondaryColor: e.target.value })}
                    className="mt-1 h-8 w-full cursor-pointer rounded border border-white/20 bg-transparent"
                  />
                </label>
                <label className="block">
                  <span className="font-bold text-[#DCE3FF]">Acento</span>
                  <input
                    type="color"
                    value={brand.accentColor}
                    onChange={(e) => setBrand({ ...brand, accentColor: e.target.value })}
                    className="mt-1 h-8 w-full cursor-pointer rounded border border-white/20 bg-transparent"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CONTENIDO DE PÁGINAS A4 PULIDAS */}
      <div className="mx-auto max-w-[840px] space-y-6 px-3 py-6 sm:px-6 sm:py-8">
        {isBrand ? (
          <>
            {/* PÁGINA 1: PORTADA Y QUÉ ES ESTE MANUAL */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-[#FFF7EE] p-7 text-[#1C2260] shadow-xl sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1C2260]/15 pb-5">
                <div className="flex items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-xs">
                  <img
                    src="/logo-otro-angulo.png"
                    alt="Otro Ángulo"
                    width={654}
                    height={143}
                    referrerPolicy="no-referrer"
                    className="block h-8 w-auto max-w-none object-contain"
                    style={{ aspectRatio: '654 / 143' }}
                  />
                </div>
                <span className="text-sm font-extrabold tracking-wide text-[#2A3BD1]">
                  {isExampleOtroAngulo ? 'Ejemplo de muestra · Marca propia' : 'Plantilla personalizada de cliente'}
                </span>
              </div>

              <div className="mt-7 rounded-2xl bg-gradient-to-br from-[#F48FC8] to-[#FFB07A] p-7 text-[#1C2260] sm:p-8">
                <p className="text-sm font-extrabold uppercase tracking-wider text-[#1C2260]">
                  Manual de identidad visual y reglas de uso
                </p>
                <h1 className="mt-2 text-3xl font-extrabold leading-tight text-[#1C2260] sm:text-4xl">
                  Manual de Marca · {brand.businessName}
                </h1>
                <p className="mt-3 text-[16.5px] font-medium leading-[1.6] text-[#1C2260]">
                  {brand.rubro}. Guía clara y práctica para usar en el celular, mandar a la imprenta o anillar en el mostrador.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#1C2260]/15 bg-white p-5">
                  <h2 className="text-lg font-extrabold text-[#1C2260]">Para qué sirve este documento</h2>
                  <p className="mt-2 text-[15.5px] leading-[1.65] text-[#2D2A4A]">
                    Evita que cada cartel, publicación o lista de precios parezca de un negocio distinto. Acá quedan definidas tus reglas propias para que todo lo que salga de tu local sea reconocible al instante.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1C2260]/15 bg-white p-5">
                  <h2 className="text-lg font-extrabold text-[#1C2260]">Cómo consultarlo todos los días</h2>
                  <ul className="mt-2 space-y-2 text-[15.5px] leading-[1.55] text-[#2D2A4A]">
                    <li>• Guardalo en tu celular para pasárselo directo a tu imprenta o diseñador de carteles.</li>
                    <li>• Imprimilo y anillalo si atendés con equipo en el mostrador.</li>
                    <li>• Usá las hojas finales para anotar pedidos e ideas.</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#1C2260]/15 bg-white p-5">
                <h2 className="text-lg font-extrabold text-[#1C2260]">Índice completo del manual</h2>
                <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 text-[15.5px] font-semibold text-[#1C2260] sm:grid-cols-2">
                  <p>1. Qué es este manual y cómo usarlo</p>
                  <p>5. Tus tipografías propias (títulos y listas)</p>
                  <p>2. Esencia, carácter y voz del negocio</p>
                  <p>6. Estilo fotográfico con luz natural</p>
                  <p>3. Tu logo, margen de respiro y reglas</p>
                  <p>7. Aplicaciones en mostrador e impresos</p>
                  <p>4. Paleta de colores y códigos exactos</p>
                  <p>8. Checklist y hoja de notas para imprenta</p>
                </div>
              </div>
            </article>

            {/* PÁGINA 2: ESENCIA Y VOZ DEL NEGOCIO */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 02 · Identidad</span>
                <span className="text-sm font-bold text-[#3A3558]">{brand.businessName}</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260] sm:text-3xl">
                Esencia, personalidad y forma de hablar
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#2D2A4A]">
                Antes de elegir colores o imprimir tarjetas, tiene que quedar claro qué hace distinto a tu negocio y cómo se comunica con la gente del barrio. La coherencia entre lo que prometés y lo que el cliente ve al entrar genera confianza inmediata.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="text-base font-extrabold text-[#1C2260]">Qué vendés u ofrecés</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    {brand.rubro}. Explicado en palabras simples, sin tecnicismos que confundan a quien compra.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="text-base font-extrabold text-[#1C2260]">A quién le hablás</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    Vecinos, clientes habituales y personas con poco tiempo que valoran la honestidad, el orden y la atención clara.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="text-base font-extrabold text-[#1C2260]">Cómo suena tu marca</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    {brand.essence}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#198754]/30 bg-[#F4FBF7] p-5">
                  <h3 className="text-base font-extrabold text-[#146C43]">Frases que sí van con tu voz</h3>
                  <ul className="mt-3 space-y-2 text-[15.5px] leading-[1.55] text-[#1C2260]">
                    <li>• Mensajes directos: qué incluye, cuánto vale y en cuánto tiempo está listo.</li>
                    <li>• Trato cercano y respetuoso, sin exagerar promesas ni usar palabras en inglés innecesarias.</li>
                    <li>• Horarios, dirección y formas de pedido siempre visibles.</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-[#D63A4A]/30 bg-[#FFF5F6] p-5">
                  <h3 className="text-base font-extrabold text-[#A72836]">Lo que evitamos siempre</h3>
                  <ul className="mt-3 space-y-2 text-[15.5px] leading-[1.55] text-[#1C2260]">
                    <li>• Textos larguísimos en mayúsculas o llenos de signos de exclamación.</li>
                    <li>• Frases vacías como “calidad premium garantizada al 100%” sin mostrar prueba real.</li>
                    <li>• Copiar el estilo de una franquicia fría si tu fuerte es el trato humano.</li>
                  </ul>
                </div>
              </div>
            </article>

            {/* PÁGINA 3: EL LOGO Y SUS REGLAS (CENTRADO ÓPTIMO, SIN DEFORMACIONES) */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 03 · El logo</span>
                <span className="text-sm font-bold text-[#3A3558]">{brand.businessName}</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260] sm:text-3xl">
                Tu logo: proporción exacta, margen de respiro y usos correctos
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#2D2A4A]">
                Un buen logo pierde fuerza si se recorta pegado al borde o se estira para hacerlo entrar en un cartel. Siempre debe respetar su proporción original, quedar perfectamente centrado en su caja y tener aire libre alrededor.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Versión principal bien centrada */}
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h3 className="text-base font-extrabold text-[#1C2260]">Versión principal sobre fondo claro</h3>
                  <div className="mt-4 flex h-36 items-center justify-center rounded-xl border border-dashed border-[#2A3BD1]/50 bg-white p-6">
                    {isExampleOtroAngulo ? (
                      <img
                        src="/logo-otro-angulo.png"
                        alt="Logo oficial de Otro Ángulo correctamente centrado y proporcionado"
                        width={654}
                        height={143}
                        referrerPolicy="no-referrer"
                        className="block max-h-12 w-auto object-contain"
                        style={{ aspectRatio: '654 / 143' }}
                      />
                    ) : (
                      <div className="flex items-center justify-center gap-3">
                        <span
                          className="inline-block h-10 w-10 shrink-0 rounded-full"
                          style={{
                            background: `linear-gradient(135deg, ${brand.accentColor} 50%, ${brand.primaryColor} 50%)`,
                          }}
                        />
                        <span className="text-xl font-extrabold text-[#1C2260]">{brand.businessName}</span>
                      </div>
                    )}
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.55] text-[#2D2A4A]">
                    La línea punteada marca la zona de respiro: ningún texto ni borde de foto debe acercarse más que la altura de la letra principal.
                  </p>
                </div>

                {/* Versión sobre fondo oscuro */}
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h3 className="text-base font-extrabold text-[#1C2260]">Sobre fondo oscuro o vidriera</h3>
                  <div className="mt-4 flex h-36 items-center justify-center rounded-xl bg-[#1C2260] p-6">
                    <div className="flex items-center justify-center rounded-xl bg-white px-5 py-3 shadow-xs">
                      {isExampleOtroAngulo ? (
                        <img
                          src="/logo-otro-angulo.png"
                          alt="Logo oficial en pastilla blanca sobre fondo oscuro"
                          width={654}
                          height={143}
                          referrerPolicy="no-referrer"
                          className="block max-h-10 w-auto object-contain"
                          style={{ aspectRatio: '654 / 143' }}
                        />
                      ) : (
                        <span className="text-lg font-extrabold text-[#1C2260]">{brand.businessName}</span>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.55] text-[#2D2A4A]">
                    Si el fondo es oscuro o tiene mucha textura, se apoya dentro de un bloque limpio claro o en versión blanca pura para garantizar lectura.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="rounded-xl border border-[#D63A4A]/25 bg-[#FFF5F6] p-5">
                  <h4 className="text-base font-extrabold text-[#A72836]">No estirar ni aplastar</h4>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#2D2A4A]">
                    Al achicar o agrandar, agarrá siempre desde una esquina manteniendo la proporción original intacta.
                  </p>
                </div>
                <div className="rounded-xl border border-[#D63A4A]/25 bg-[#FFF5F6] p-5">
                  <h4 className="text-base font-extrabold text-[#A72836]">No descentrar</h4>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#2D2A4A]">
                    No lo pegues contra el margen superior de etiquetas o fotos. Centrá visualmente el bloque completo.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h4 className="text-base font-extrabold text-[#1C2260]">Tamaño mínimo legible</h4>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#2D2A4A]">
                    En papel impreso no reducir a menos de 3,5 cm de ancho; en pantalla, mínimo 130 px para que se lea nítido.
                  </p>
                </div>
              </div>
            </article>

            {/* PÁGINA 4: PALETA DE COLORES */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 04 · Colores</span>
                <span className="text-sm font-bold text-[#3A3558]">{brand.businessName}</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260] sm:text-3xl">
                Paleta de colores y regla 60 · 30 · 10
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#2D2A4A]">
                Usar siempre los mismos tres tonos hace que el cliente reconozca tus posteos, bolsas o carteles sin siquiera leer el nombre. Guardá estos códigos para tu imprenta, plotter o programas de edición.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="overflow-hidden rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE]">
                  <div className="h-24 w-full" style={{ backgroundColor: brand.secondaryColor }} />
                  <div className="p-5">
                    <h3 className="text-base font-extrabold text-[#1C2260]">60% · Fondo base</h3>
                    <p className="mt-1 tabular-nums text-[15px] font-bold text-[#2A3BD1]">
                      HEX {brand.secondaryColor.toUpperCase()}
                    </p>
                    <p className="tabular-nums text-sm text-[#3A3558]">
                      RGB ({hexToRgb(brand.secondaryColor)})
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.5] text-[#2D2A4A]">
                      Para fondos de listas, cartas, folletos y hojas limpias que no cansen la vista.
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE]">
                  <div className="h-24 w-full" style={{ backgroundColor: brand.primaryColor }} />
                  <div className="p-5">
                    <h3 className="text-base font-extrabold text-[#1C2260]">30% · Color principal</h3>
                    <p className="mt-1 tabular-nums text-[15px] font-bold text-[#2A3BD1]">
                      HEX {brand.primaryColor.toUpperCase()}
                    </p>
                    <p className="tabular-nums text-sm text-[#3A3558]">
                      RGB ({hexToRgb(brand.primaryColor)})
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.5] text-[#2D2A4A]">
                      Para títulos, precios, textos importantes, marcos y botones de lectura fuerte.
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE]">
                  <div className="h-24 w-full" style={{ backgroundColor: brand.accentColor }} />
                  <div className="p-5">
                    <h3 className="text-base font-extrabold text-[#1C2260]">10% · Detalle y acento</h3>
                    <p className="mt-1 tabular-nums text-[15px] font-bold text-[#2A3BD1]">
                      HEX {brand.accentColor.toUpperCase()}
                    </p>
                    <p className="tabular-nums text-sm text-[#3A3558]">
                      RGB ({hexToRgb(brand.accentColor)})
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.5] text-[#2D2A4A]">
                      Para destacar promos, números o etiquetas. Nunca pongas texto blanco encima si es tono claro.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-[#1C2260] p-6 text-white">
                <h3 className="text-lg font-extrabold text-white">Regla de oro de contraste para leer sin esfuerzo</h3>
                <p className="mt-2 text-[15.5px] leading-[1.6] text-[#E6EBFF]">
                  Sobre fondos claros, rosados o naranjas siempre escribimos con letra azul oscura o negra. Reservamos la letra blanca únicamente para fondos oscuros de alto contraste. Así cualquier persona de 35 a 70 años lee rápido desde el celular o la vereda.
                </p>
              </div>
            </article>

            {/* PÁGINA 5: TIPOGRAFÍAS PROPIAS DEL CLIENTE (NUNCA FORZANDO LA DE JULIETA) */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 05 · Tipografías</span>
                <span className="text-sm font-bold text-[#3A3558]">{brand.businessName}</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260] sm:text-3xl">
                Las letras definidas para TU negocio (no letras al azar)
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#2D2A4A]">
                Cada comercio tiene su propia personalidad. Por eso en este manual usamos exclusivamente las dos tipografías definidas para <strong>{brand.businessName}</strong> según su rubro y estilo, no las tipografías de otros negocios ni las de quien diseñó tu manual.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-6">
                  <p className="text-sm font-extrabold text-[#2A3BD1]">01 · Tipografía de títulos y carteles</p>
                  <h3 className="mt-2 text-xl font-extrabold text-[#1C2260]">{brand.headingFont}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    Se usa en nombres de productos, encabezados de carta, vidrieras y placas principales. Debe verse firme a distancia y jamás cortarse en dos palabras apretadas.
                  </p>
                  <div className="mt-4 rounded-lg bg-white p-4 border border-[#1C2260]/10">
                    <p className="text-lg font-extrabold text-[#1C2260]">Aa Bb Cc · 1234567890</p>
                    <p className="mt-1 text-sm text-[#3A3558]">Ejemplo de peso grueso para títulos claros</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-6">
                  <p className="text-sm font-extrabold text-[#2A3BD1]">02 · Tipografía de textos, precios y listas</p>
                  <h3 className="mt-2 text-xl font-extrabold text-[#1C2260]">{brand.bodyFont}</h3>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    Se usa en descripciones, horarios, ingredientes, medidas y precios. Priorizamos letras limpias y parejas para que nadie confunda un 3 con un 8 o un $15.000 con un $150.000.
                  </p>
                  <div className="mt-4 rounded-lg bg-white p-4 border border-[#1C2260]/10">
                    <p className="text-[16px] font-medium text-[#1C2260]">Aa Bb Cc · $12.500 · Lunes a Sábado</p>
                    <p className="mt-1 text-sm text-[#3A3558]">Lectura cómoda en celular e impreso A4</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                <h3 className="text-lg font-extrabold text-[#1C2260]">Tamaños recomendados para que nunca falte aire</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3 text-[15.5px]">
                  <div className="rounded-lg bg-white p-4 border border-[#1C2260]/10">
                    <p className="font-extrabold text-[#1C2260]">Carteles e impresos</p>
                    <p className="mt-1 text-[#2D2A4A]">Títulos grandes (24–36 pt) y precios claros (14–18 pt).</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-[#1C2260]/10">
                    <p className="font-extrabold text-[#1C2260]">Listas de WhatsApp</p>
                    <p className="mt-1 text-[#2D2A4A]">Cuerpo mínimo de 15–16 px para leer sin hacer zoom.</p>
                  </div>
                  <div className="rounded-lg bg-white p-4 border border-[#1C2260]/10">
                    <p className="font-extrabold text-[#1C2260]">Cuidado de columnas</p>
                    <p className="mt-1 text-[#2D2A4A]">No apretar palabras en cajitas chicas ni cortar renglones.</p>
                  </div>
                </div>
              </div>
            </article>

            {/* PÁGINA 6: ESTILO FOTOGRÁFICO */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 06 · Fotografía</span>
                <span className="text-sm font-bold text-[#3A3558]">{brand.businessName}</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260] sm:text-3xl">
                Estilo fotográfico real: luz natural, verdad y respeto
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#2D2A4A]">
                La fotografía de tu negocio tiene una sola misión: que quien mira la pantalla sienta que ya entró al local y vea el producto tal cual lo va a recibir. Sin filtros que mientan ni imágenes artificiales.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="text-lg font-extrabold text-[#1C2260]">Luz natural y limpieza de encuadre</h3>
                  <ul className="mt-3 space-y-2.5 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    <li>• Sacar cerca de ventanas o puertas abiertas aprovechando la luz del día.</li>
                    <li>• Limpiar la lente del celular antes de sacar cualquier foto rápida de reposición.</li>
                    <li>• Despejar el fondo de cables, trapos o cajas que distraen del producto principal.</li>
                  </ul>
                </div>

                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="text-lg font-extrabold text-[#1C2260]">Cero IA y privacidad cuidada</h3>
                  <ul className="mt-3 space-y-2.5 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    <li>• Prohibido subir imágenes generadas con inteligencia artificial que deformen lo que vendés.</li>
                    <li>• No mostrar caras de clientes ni de tu equipo sin consentimiento expreso previo.</li>
                    <li>• Encuadrar manos trabajando, herramientas, mostrador limpio y producto terminado.</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="overflow-hidden rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE]">
                  <img src="/fotos/barberia/7.jpg" alt="Ejemplo de luz natural en salón" referrerPolicy="no-referrer" className="aspect-[4/3] w-full object-cover" />
                  <p className="p-3 text-sm font-bold text-[#1C2260]">Luz natural real</p>
                </div>
                <div className="overflow-hidden rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE]">
                  <img src="/fotos/barberia/1.jpg" alt="Ejemplo de detalle nítido de oficio" referrerPolicy="no-referrer" className="aspect-[4/3] w-full object-cover" />
                  <p className="p-3 text-sm font-bold text-[#1C2260]">Detalle nítido</p>
                </div>
                <div className="overflow-hidden rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE]">
                  <img src="/fotos/barberia/4.jpg" alt="Ejemplo de equipo sin posar" referrerPolicy="no-referrer" className="aspect-[4/3] w-full object-cover" />
                  <p className="p-3 text-sm font-bold text-[#1C2260]">Equipo en acción</p>
                </div>
              </div>
            </article>

            {/* PÁGINA 7: APLICACIONES EN LA VIDA REAL */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 07 · Aplicaciones reales</span>
                <span className="text-sm font-bold text-[#3A3558]">{brand.businessName}</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260] sm:text-3xl">
                Cómo se ve tu marca en el día a día del local
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#2D2A4A]">
                La identidad no queda encerrada en una pantalla. Estas son las piezas concretas donde tus clientes tocan, leen y recuerdan tu negocio todos los días.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h3 className="text-lg font-extrabold text-[#1C2260]">Stickers, bolsas y etiquetas</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    Plancha A4 autoadhesiva para cerrar bolsas, cajas o frascos. Con tu logo bien centrado, nombre claro y un dato corto para volver a pedir (WhatsApp o Instagram).
                  </p>
                </div>
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h3 className="text-lg font-extrabold text-[#1C2260]">Mostrador y vidriera</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    Carteles de horario, QR de pago o catálogo en acrílico y plotter limpio en el frente. Pocos datos grandes que se lean caminando desde la vereda.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h3 className="text-lg font-extrabold text-[#1C2260]">Cartas, menús y listas de precios</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    Columnas ordenadas, precios alineados a la derecha, categorías claras y letra grande. Misma estética para imprimir en papel y mandar por WhatsApp.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h3 className="text-lg font-extrabold text-[#1C2260]">Tarjetas y ropa de trabajo</h3>
                  <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                    Delantales, remeras o tarjetas personales con tu color principal y logo limpio sobre el pecho o dorso, sin saturar con cinco teléfonos distintos.
                  </p>
                </div>
              </div>
            </article>

            {/* PÁGINA 8: CHECKLIST DE COHERENCIA Y NOTAS */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 08 · Control y notas</span>
                <span className="text-sm font-bold text-[#3A3558]">{brand.businessName}</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260] sm:text-3xl">
                Checklist antes de imprimir o publicar + hoja de notas
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-3 text-[15.5px] sm:grid-cols-2">
                {[
                  '¿El logo está sin estirar y con aire libre alrededor?',
                  '¿Usé los colores oficiales respetando alto contraste?',
                  '¿Usé únicamente las dos tipografías elegidas para mi negocio?',
                  '¿Las fotos son reales, nítidas y sacadas con luz natural?',
                  '¿Los precios, horarios y WhatsApp están actualizados?',
                  '¿El texto se lee fácil sin hacer zoom desde el celular?',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-4"
                  >
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#2A3BD1]" aria-hidden="true" />
                    <span className="font-medium text-[#1C2260]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#1C2260]/20 bg-[#FFF7EE] p-6">
                <h3 className="text-lg font-extrabold text-[#1C2260]">
                  Notas de impresión, cambios e ideas del local
                </h3>
                <div className="mt-4 space-y-5">
                  {[1, 2, 3, 4, 5, 6].map((line) => (
                    <div key={line} className="border-b border-[#1C2260]/25 pb-3" />
                  ))}
                </div>
              </div>
            </article>
          </>
        ) : (
          /* ===================== GUÍA DE CANALES DE VENTA (10 CAPÍTULOS COMPLETOS) ===================== */
          <>
            {/* PÁGINA 1: PORTADA Y CÓMO USAR ESTA GUÍA */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-[#FFF7EE] p-7 text-[#1C2260] shadow-xl sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1C2260]/15 pb-5">
                <div className="flex items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-xs">
                  <img
                    src="/logo-otro-angulo.png"
                    alt="Otro Ángulo"
                    width={654}
                    height={143}
                    referrerPolicy="no-referrer"
                    className="block h-8 w-auto max-w-none object-contain"
                    style={{ aspectRatio: '654 / 143' }}
                  />
                </div>
                <span className="text-sm font-extrabold text-[#2A3BD1]">
                  Manual práctico · Edición para imprimir o usar en pantalla
                </span>
              </div>

              <div className="mt-7 rounded-2xl bg-[#1C2260] p-7 text-white sm:p-8">
                <p className="text-sm font-extrabold uppercase tracking-wider text-[#FFB07A]">
                  Sin dar contraseñas · Paso a paso en palabras simples
                </p>
                <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Guía de Canales de Venta
                </h1>
                <p className="mt-3 text-[16.5px] leading-[1.6] text-[#E6EBFF]">
                  Qué poner y en qué orden exacto en Google Maps, WhatsApp Business, Instagram, Mercado Libre, PedidosYa, Rappi y tu catálogo. Pensada para leer rápido y aplicarlo vos mismo cuando necesites.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#1C2260]/15 bg-white p-5">
                  <h2 className="text-lg font-extrabold text-[#1C2260]">Cómo aprovechar esta guía</h2>
                  <p className="mt-2 text-[15.5px] leading-[1.65] text-[#2D2A4A]">
                    No hace falta leerla de corrido. Abrí el capítulo del canal que querés ordenar hoy, tachá cada casillero a medida que lo completás y anotá tus borradores en las líneas libres.
                  </p>
                </div>
                <div className="rounded-xl border border-[#1C2260]/15 bg-white p-5">
                  <h2 className="text-lg font-extrabold text-[#1C2260]">Contenido completo (10 capítulos)</h2>
                  <div className="mt-2 grid grid-cols-1 gap-1.5 text-[15px] font-semibold text-[#1C2260]">
                    <p>1. Uso práctico · 2. Regla de 5 segundos · 3. Google Maps</p>
                    <p>4. WhatsApp Business · 5. Instagram (5 espacios) · 6. Mercado Libre</p>
                    <p>7. PedidosYa/Rappi · 8. Tiendas y listas · 9. Palabras + competencia · 10. Rutina</p>
                  </div>
                </div>
              </div>
            </article>

            {/* PÁGINA 2: REGLA DE LOS 5 SEGUNDOS + GOOGLE MAPS */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulos 02 y 03</span>
                <span className="text-sm font-bold text-[#3A3558]">Otro Ángulo · Guía de Canales</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 2 · La regla de los 5 segundos
              </h2>
              <p className="mt-2 text-[16px] leading-[1.65] text-[#2D2A4A]">
                Quien busca un comercio desde el celular decide en cinco segundos si sigue leyendo o cierra la pestaña. En esa primera mirada tiene que responder tres preguntas sin adivinar: <strong>qué vendés, dónde atendés y cómo se pide o reserva</strong>. Una foto real con luz natural vale más que cualquier frase larga.
              </p>

              <h2 className="mt-7 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 3 · Tu ficha de Google Maps renglón por renglón
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-[15.5px]">
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <p className="font-extrabold text-[#1C2260]">1. Nombre y categoría principal</p>
                  <p className="mt-1.5 leading-[1.6] text-[#2D2A4A]">
                    Poné el nombre real del cartel de tu local y elegí la categoría exacta de lo que más vendés. No llenes el título de palabras repetidas.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <p className="font-extrabold text-[#1C2260]">2. Horarios, teléfono y WhatsApp</p>
                  <p className="mt-1.5 leading-[1.6] text-[#2D2A4A]">
                    Mantené feriados y cortes del mediodía al día. Nada frustra más a un vecino que caminar diez cuadras y encontrar la persiana baja cuando Google decía abierto.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <p className="font-extrabold text-[#1C2260]">3. Orden de fotos reales</p>
                  <p className="mt-1.5 leading-[1.6] text-[#2D2A4A]">
                    Subí primero el frente de tu local de día para ubicarte rápido, luego tres fotos claras de adentro y seis fotos nítidas de tus productos estrella.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <p className="font-extrabold text-[#1C2260]">4. Cómo responder reseñas</p>
                  <p className="mt-1.5 leading-[1.6] text-[#2D2A4A]">
                    Agradecé siempre por su nombre las buenas reseñas. Si llega una queja, respondé breve, educado y ofrecé solucionarlo por privado sin discutir en público.
                  </p>
                </div>
              </div>
            </article>

            {/* PÁGINA 3: WHATSAPP BUSINESS + INSTAGRAM */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulos 04 y 05</span>
                <span className="text-sm font-bold text-[#3A3558]">Otro Ángulo · Guía de Canales</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 4 · WhatsApp Business para ahorrar horas por semana
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 text-[15.5px]">
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <p className="font-extrabold text-[#1C2260]">Perfil y mensajes automáticos</p>
                  <p className="mt-1.5 leading-[1.6] text-[#2D2A4A]">
                    Usá tu logo centrado (nunca una selfie borrosa), cargá dirección y horario real, y dejá listo un mensaje de bienvenida claro y otro para fuera de horario.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <p className="font-extrabold text-[#1C2260]">Respuestas rápidas con atajos (/)</p>
                  <p className="mt-1.5 leading-[1.6] text-[#2D2A4A]">
                    Guardá atajos como <strong>/precio</strong>, <strong>/envio</strong>, <strong>/horarios</strong> y <strong>/sena</strong> para no escribir lo mismo 40 veces mientras atendés el mostrador.
                  </p>
                </div>
              </div>

              <h2 className="mt-7 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 5 · Instagram: los 5 espacios que deciden la compra
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.6] text-[#2D2A4A]">
                No necesitás bailar ni publicar todos los días. Si ordenás estos cinco lugares de tu perfil una sola vez, cualquiera entiende todo apenas entra:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 text-[15.5px]">
                {[
                  '1. Foto de perfil: tu logo nítido y centrado sobre fondo limpio, legible incluso en círculo chico.',
                  '2. Nombre en negrita: tu marca + qué vendés + tu barrio (ej.: “Sano · Libros Usados · Lanús”). Así te encuentran en el buscador.',
                  '3. Biografía en 3 renglones: qué ofrecés + días/horarios o envíos + cómo pedir.',
                  '4. Enlace directo: link limpio a tu WhatsApp con mensaje prearmado o a tu lista de precios.',
                  '5. Historias destacadas: solo 4 carpetas útiles (“Precios”, “Cómo llegar”, “Trabajos”, “Horarios”).',
                ].map((row) => (
                  <div key={row} className="rounded-xl bg-[#FFF7EE] px-5 py-3.5 font-medium text-[#1C2260] border border-[#1C2260]/10">
                    {row}
                  </div>
                ))}
              </div>
            </article>

            {/* PÁGINA 4: MERCADO LIBRE + PEDIDOSYA / RAPPI */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulos 06 y 07</span>
                <span className="text-sm font-bold text-[#3A3558]">Otro Ángulo · Guía de Canales</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 6 · Mercado Libre sin preguntas repetidas
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 text-[15.5px]">
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="font-extrabold text-[#1C2260]">Fórmula del título y orden de fotos</h3>
                  <p className="mt-2 leading-[1.6] text-[#2D2A4A]">
                    Escribí: <strong>Producto + Marca/Material + Medida o Presentación + Uso</strong>. Subí foto 1 nítida de frente sobre fondo prolijo, foto 2 de detalle/textura y foto 3 mostrando tamaño real.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="font-extrabold text-[#1C2260]">Descripción honesta en 4 bloques</h3>
                  <p className="mt-2 leading-[1.6] text-[#2D2A4A]">
                    Detallá en viñetas: 1) Qué incluye la compra, 2) Qué NO incluye, 3) Medidas o tiempos de despacho, 4) Retiro por el local y horarios. Menos dudas, más compras directas.
                  </p>
                </div>
              </div>

              <h2 className="mt-7 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 7 · PedidosYa, Rappi y tiendas de entrega rápida
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3 text-[15.5px]">
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="font-extrabold text-[#1C2260]">Orden de menú</h3>
                  <p className="mt-2 leading-[1.55] text-[#2D2A4A]">
                    Poné tus combos y lo más pedido arriba de todo. Agrupá en 4 o 5 categorías claras para elegir rápido.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="font-extrabold text-[#1C2260]">Fotos que den hambre</h3>
                  <p className="mt-2 leading-[1.55] text-[#2D2A4A]">
                    Luz natural, plato limpio y porción real igual a la que llega en la caja. Evita reclamos y devoluciones.
                  </p>
                </div>
                <div className="rounded-xl bg-[#FFF7EE] p-5 border border-[#1C2260]/12">
                  <h3 className="font-extrabold text-[#1C2260]">Descripciones claras</h3>
                  <p className="mt-2 leading-[1.55] text-[#2D2A4A]">
                    Indicá gramos, unidades, si trae guarnición o salsas y pausá al instante lo que se quedó sin stock.
                  </p>
                </div>
              </div>
            </article>

            {/* PÁGINA 5: TIENDAS ONLINE, PALABRAS QUE VENDEN Y COMPETENCIA */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulos 08 y 09</span>
                <span className="text-sm font-bold text-[#3A3558]">Otro Ángulo · Guía de Canales</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 8 · Tiendas online, catálogos y listas por WhatsApp
              </h2>
              <p className="mt-2 text-[16px] leading-[1.65] text-[#2D2A4A]">
                Ya sea una tienda online o un PDF prolijo por WhatsApp, mantené el mismo orden: <strong>Nombre del producto → Qué resuelve → Precio en pesos ($) → Medios de pago y envío</strong>. Si cambiás precios seguido, dejá la fecha arriba (“Lista vigente · Mes/Año”) para transmitir seriedad.
              </p>

              <h2 className="mt-7 text-2xl font-extrabold text-[#1C2260]">
                Capítulo 9 · Palabras que venden vs. frases que confunden + tu zona
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 text-[15.5px]">
                <div className="rounded-xl border border-[#198754]/30 bg-[#F4FBF7] p-5">
                  <h3 className="font-extrabold text-[#146C43]">Usá palabras concretas</h3>
                  <ul className="mt-2 space-y-2 leading-[1.55] text-[#1C2260]">
                    <li>• “Listo en 48 hs” en lugar de “Entrega ágil”.</li>
                    <li>• “Fotos reales de hoy” en lugar de “Calidad garantizada”.</li>
                    <li>• “Seña del 50% por transferencia” en lugar de “Consulte condiciones”.</li>
                  </ul>
                </div>
                <div className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-5">
                  <h3 className="font-extrabold text-[#1C2260]">Mini análisis de 3 competidores</h3>
                  <p className="mt-2 leading-[1.6] text-[#2D2A4A]">
                    Elegí 3 comercios similares de tu zona y mirá sus fichas: 1) Qué hacen bien en sus fotos, 2) Qué pregunta dejan sin responder, 3) Qué hacés mejor vos para destacarlo primero.
                  </p>
                </div>
              </div>
            </article>

            {/* PÁGINA 6: RUTINA SEMANAL Y HOJA DE TRABAJO */}
            <article className="manual-page rounded-2xl border border-[#1C2260]/15 bg-white p-7 text-[#1C2260] shadow-xl sm:p-10">
              <header className="flex items-center justify-between gap-4 border-b border-[#1C2260]/15 pb-4">
                <span className="text-sm font-extrabold text-[#2A3BD1]">Capítulo 10 · Rutina y notas</span>
                <span className="text-sm font-bold text-[#3A3558]">Otro Ángulo · Guía de Canales</span>
              </header>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1C2260]">
                Rutina de 10 minutos por semana (y nada más)
              </h2>
              <p className="mt-2 text-[16px] leading-[1.65] text-[#2D2A4A]">
                No hace falta vivir pegado al teléfono. Elegí un día tranquilo (por ejemplo martes a la mañana) y chequeá estos cinco puntos:
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 text-[15.5px] sm:grid-cols-2">
                {[
                  '[  ] Revisar horarios especiales o feriados en Google Maps.',
                  '[  ] Responder las reseñas nuevas con respeto y nombre propio.',
                  '[  ] Actualizar precios o faltantes en catálogo y listas de WhatsApp.',
                  '[  ] Sacar 1 o 2 fotos con luz natural de lo nuevo que entró.',
                  '[  ] Guardar en Respuestas Rápidas cualquier pregunta repetida de la semana.',
                  '[  ] Chequear que el link de Instagram abra directo a tu WhatsApp.',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-[#1C2260]/15 bg-[#FFF7EE] p-4 font-semibold text-[#1C2260]"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#1C2260]/20 bg-[#FFF7EE] p-6">
                <h3 className="text-lg font-extrabold text-[#1C2260]">
                  Mis 3 competidores y cambios pendientes de mi local
                </h3>
                <div className="mt-4 space-y-5">
                  {[1, 2, 3, 4, 5, 6].map((line) => (
                    <div key={line} className="border-b border-[#1C2260]/25 pb-3" />
                  ))}
                </div>
              </div>
            </article>
          </>
        )}
      </div>
    </div>
  );
};
