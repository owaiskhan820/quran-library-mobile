import { useEffect, useRef } from "react";

/**
 * While `isOpen`, the Android back button closes this overlay instead of
 * leaving the screen. Overlays stack: back closes the most recent one first
 * (the listener lives in components/Providers.tsx).
 */
export function useBackClose(isOpen: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const w = window as unknown as { __activeOverlays?: Array<() => void> };
    const handleClose = () => onCloseRef.current();
    (w.__activeOverlays ||= []).push(handleClose);
    return () => {
      w.__activeOverlays = (w.__activeOverlays || []).filter((cb) => cb !== handleClose);
    };
  }, [isOpen]);
}
