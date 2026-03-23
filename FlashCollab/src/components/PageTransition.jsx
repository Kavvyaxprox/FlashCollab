import { useEffect } from 'react';

export default function PageTransition({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1350);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="page-transition">
      <div className="page-transition-logo">
        Flash<span>Collab</span>
      </div>
    </div>
  );
}
