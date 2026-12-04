import React, { useEffect, useRef, useState } from 'react';

export function useHoverTapGlow(tapLingerMs = 750) {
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

  const handlers = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => {
      setIsHovered(false);
      setIsTouchHeld(false);
    },
    onPointerDown: (e: React.PointerEvent) => {
      setIsTouchHeld(true);
      if (e.pointerType !== 'mouse') {
        if (tapTimerRef.current !== null) {
          window.clearTimeout(tapTimerRef.current);
        }
        setIsTapLingering(true);
      }
    },
    onPointerUp: (e: React.PointerEvent) => {
      setIsTouchHeld(false);
      if (e.pointerType !== 'mouse') {
        if (tapTimerRef.current !== null) {
          window.clearTimeout(tapTimerRef.current);
        }
        tapTimerRef.current = window.setTimeout(() => {
          setIsTapLingering(false);
        }, tapLingerMs);
      }
    },
    onPointerCancel: (e: React.PointerEvent) => {
      setIsTouchHeld(false);
      if (e.pointerType !== 'mouse') {
        if (tapTimerRef.current !== null) {
          window.clearTimeout(tapTimerRef.current);
        }
        tapTimerRef.current = window.setTimeout(() => {
          setIsTapLingering(false);
        }, tapLingerMs);
      }
    },
    onFocus: () => setIsHovered(true),
    onBlur: () => setIsHovered(false),
  };

  return { isActive, handlers };
}
