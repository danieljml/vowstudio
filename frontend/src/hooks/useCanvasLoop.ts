import { useEffect, useRef } from 'react';

export function useCanvasLoop(
  callback: (tick: number) => void,
  isPlaying: boolean,
  fps = 12
) {
  const tickRef = useRef(0);
  const lastRef = useRef(0);
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    if (!isPlaying) {
      cbRef.current(tickRef.current);
      return;
    }
    let frameId = 0;
    const interval = 1000 / Math.max(1, fps);

    const loop = (timestamp: number) => {
      if (timestamp - lastRef.current >= interval) {
        tickRef.current += 1;
        lastRef.current = timestamp;
        cbRef.current(tickRef.current);
      }
      frameId = window.requestAnimationFrame(loop);
    };

    cbRef.current(tickRef.current);
    frameId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPlaying, fps]);
}