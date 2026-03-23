import { useEffect } from 'react';

export default function useCursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const ring   = document.getElementById('cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx - 4.5 + 'px';
      cursor.style.top  = my - 4.5 + 'px';
    };

    const tick = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx - 16 + 'px';
      ring.style.top  = ry - 16 + 'px';
      requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMove);
    tick();
    return () => document.removeEventListener('mousemove', onMove);
  }, []);
}
