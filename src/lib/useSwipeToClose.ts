import React, { useCallback, useRef, useState } from 'react';

interface SwipeToCloseOptions {
  onClose: () => void;
  thresholdPx?: number;
}

/**
 * Hook ringan untuk menutup modal / bottom sheet di mobile cukup dengan swipe ke bawah.
 * Hanya aktif jika elemen modal berada di posisi scroll paling atas (scrollTop <= 2).
 */
export function useSwipeToClose({ onClose, thresholdPx = 72 }: SwipeToCloseOptions) {
  const [dragY, setDragY] = useState(0);
  const startRef = useRef<{ x: number; y: number; active: boolean } | null>(null);

  const onTouchStart = useCallback((e: React.TouchEvent<HTMLElement>) => {
    const t = e.touches[0];
    if (!t) return;
    const el = e.currentTarget;
    if (el.scrollTop > 4) {
      startRef.current = null;
      return;
    }
    startRef.current = { x: t.clientX, y: t.clientY, active: true };
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent<HTMLElement>) => {
    const start = startRef.current;
    const t = e.touches[0];
    if (!start || !start.active || !t) return;
    const dy = t.clientY - start.y;
    const dx = Math.abs(t.clientX - start.x);
    if (dy > 8 && dy > dx * 1.15) {
      setDragY(Math.min(dy, 220));
    } else if (dy <= 0) {
      setDragY(0);
    }
  }, []);

  const onTouchEnd = useCallback(() => {
    const shouldClose = dragY >= thresholdPx;
    startRef.current = null;
    setDragY(0);
    if (shouldClose) {
      onClose();
    }
  }, [dragY, onClose, thresholdPx]);

  const onTouchCancel = useCallback(() => {
    startRef.current = null;
    setDragY(0);
  }, []);

  return {
    dragY,
    swipeHandlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel
    },
    swipeStyle: (dragY > 0
      ? {
          transform: `translate3d(0, ${dragY}px, 0)`,
          transition: 'none'
        }
      : undefined) as { transform: string; transition: string } | undefined
  };
}
