import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface AvLogoProps {
  src: string;
  brandName?: string;
}

/**
 * Extracts the exact uploaded logo symbol from its white background via Canvas
 * alpha-masking and adapts its colors strictly to the website palette
 * (#FFFFFF -> #398FFF) while preserving exact shape and proportions.
 */
function useAdaptedLogoSrc(src: string): string | null {
  const [adaptedSrc, setAdaptedSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      if (cancelled) return;
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) return;

        const rawCanvas = document.createElement('canvas');
        rawCanvas.width = w;
        rawCanvas.height = h;
        const rawCtx = rawCanvas.getContext('2d');
        if (!rawCtx) return;

        rawCtx.drawImage(img, 0, 0);
        const imageData = rawCtx.getImageData(0, 0, w, h);
        const data = imageData.data;

        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            const minChannel = Math.min(r, g, b) / 255;
            const rawAlpha = Math.max(0, Math.min(1, (0.88 - minChannel) / 0.34));
            const alphaByte = Math.round(rawAlpha * 255);

            data[idx + 3] = alphaByte;

            if (alphaByte > 24) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX < minX || maxY < minY) return;
        rawCtx.putImageData(imageData, 0, 0);

        const boxW = maxX - minX + 1;
        const boxH = maxY - minY + 1;
        const pad = Math.round(Math.max(boxW, boxH) * 0.06);
        const outSize = Math.max(boxW, boxH) + pad * 2;

        const outCanvas = document.createElement('canvas');
        outCanvas.width = outSize;
        outCanvas.height = outSize;
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) return;

        const drawX = Math.round((outSize - boxW) / 2);
        const drawY = Math.round((outSize - boxH) / 2);

        outCtx.drawImage(rawCanvas, minX, minY, boxW, boxH, drawX, drawY, boxW, boxH);

        outCtx.globalCompositeOperation = 'source-in';
        const grad = outCtx.createLinearGradient(0, 0, outSize, outSize);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.5, '#89C4FF');
        grad.addColorStop(1, '#398FFF');
        outCtx.fillStyle = grad;
        outCtx.fillRect(0, 0, outSize, outSize);

        if (!cancelled) {
          setAdaptedSrc(outCanvas.toDataURL('image/png'));
        }
      } catch {
        // Fallback cleanly if canvas pixel access fails
      }
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return adaptedSrc;
}

export const AvLogo: React.FC<AvLogoProps> = ({ src, brandName = "AMAN'S VISUAL" }) => {
  const adaptedSrc = useAdaptedLogoSrc(src);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchHeld, setIsTouchHeld] = useState(false);
  const [isTapLingering, setIsTapLingering] = useState(false);
  const tapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const isActive = isHovered || isTouchHeld || isTapLingering;

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    setIsTouchHeld(true);
    if (e.pointerType !== 'mouse') {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
      setIsTapLingering(true);
    }
  };

  const handlePointerRelease = (e: React.PointerEvent<HTMLButtonElement>) => {
    setIsTouchHeld(false);
    if (e.pointerType !== 'mouse') {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
      tapTimerRef.current = window.setTimeout(() => {
        setIsTapLingering(false);
      }, 750);
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Spreading soft blue light + subtle pulse aura around the logo */}
      <motion.span
        aria-hidden="true"
        animate={
          isActive
            ? {
                opacity: [0.55, 0.9, 0.55],
                scale: [1.05, 1.28, 1.05],
              }
            : {
                opacity: 0.16,
                scale: 0.92,
              }
        }
        transition={
          isActive
            ? {
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : {
                duration: 0.32,
                ease: [0.16, 1, 0.3, 1],
              }
        }
        className="pointer-events-none absolute -inset-2.5 rounded-3xl blur-xl"
        style={{
          background:
            'radial-gradient(circle, rgba(57,143,255,0.45) 0%, rgba(57,143,255,0.2) 55%, transparent 80%)',
        }}
      />

      {/* Subtle pulsing outer border ring on hover/tap */}
      <motion.span
        aria-hidden="true"
        animate={
          isActive
            ? {
                opacity: [0.6, 0, 0.6],
                scale: [1, 1.18, 1],
              }
            : {
                opacity: 0,
                scale: 1,
              }
        }
        transition={
          isActive
            ? {
                duration: 1.6,
                repeat: Infinity,
                ease: 'easeOut',
              }
            : {
                duration: 0.25,
              }
        }
        className="pointer-events-none absolute inset-0 rounded-2xl border border-[#398FFF]"
      />

      {/* Premium Rounded-Square Interactive Button */}
      <motion.button
        type="button"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setIsTouchHeld(false);
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerRelease}
        onPointerCancel={handlePointerRelease}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={`${brandName} interactive logo`}
        animate={{
          scale: isActive ? 1.08 : 1,
          borderColor: isActive ? 'rgba(57, 143, 255, 0.95)' : 'rgba(57, 143, 255, 0.38)',
          boxShadow: isActive
            ? '0 0 24px rgba(57,143,255,0.45), 0 0 10px rgba(57,143,255,0.35), inset 0 1px 0 rgba(255,255,255,0.22)'
            : '0 8px 20px rgba(2,6,23,0.65), 0 0 12px rgba(57,143,255,0.16), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-2xl border bg-gradient-to-br from-[#0F2145]/90 via-[#0A162E]/95 to-[#070D19]/98 backdrop-blur-md flex items-center justify-center p-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] touch-manipulation"
      >
        {/* Subtle inner blue sheen on active */}
        <motion.span
          aria-hidden="true"
          animate={{ opacity: isActive ? 0.35 : 0 }}
          transition={{ duration: 0.28 }}
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-[#398FFF]/25 via-transparent to-white/10"
        />

        {/* Exact Uploaded AV Logo Centered Inside */}
        <motion.div
          animate={
            isActive
              ? {
                  scale: [1.04, 1.09, 1.04],
                }
              : {
                  scale: 1,
                }
          }
          transition={
            isActive
              ? {
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : {
                  duration: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }
          }
          className="relative z-10 w-full h-full flex items-center justify-center"
        >
          {adaptedSrc ? (
            <img
              src={adaptedSrc}
              alt={`${brandName} logo`}
              draggable={false}
              className="w-full h-full object-contain select-none transition-[filter] duration-300"
              style={{
                filter: isActive
                  ? 'drop-shadow(0 0 10px rgba(57,143,255,0.75))'
                  : 'drop-shadow(0 0 4px rgba(57,143,255,0.3))',
              }}
            />
          ) : (
            <img
              src={src}
              alt={`${brandName} logo`}
              draggable={false}
              className="w-full h-full object-contain select-none opacity-0"
            />
          )}
        </motion.div>
      </motion.button>
    </div>
  );
};
