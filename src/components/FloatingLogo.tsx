import React from 'react';

interface FloatingLogoProps {
  inverted?: boolean;
}

/**
 * Logo oficial de Otro Ángulo (/logo-otro-angulo.png, 654x158)
 * con compensación óptica vertical por el trazo descendente de la "g"
 * para quedar alineado al eje horizontal del texto de la barra.
 */
export const FloatingLogo: React.FC<FloatingLogoProps> = ({ inverted = false }) => {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none transition-colors ${
        inverted
          ? 'rounded-xl bg-white px-3.5 py-2 shadow-xs'
          : 'translate-y-[2.5px] dark:rounded-xl dark:bg-white/95 dark:px-2.5 dark:py-1'
      }`}
    >
      <img
        src="/logo-otro-angulo.png"
        alt="Otro Ángulo"
        width={654}
        height={158}
        referrerPolicy="no-referrer"
        className="block h-7 w-auto max-w-none object-contain sm:h-8"
        style={{ aspectRatio: '654 / 158' }}
      />
    </span>
  );
};
