'use client';

import { useEffect, useRef, type ReactNode } from "react";

type FitTitleProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

const BASE_SIZE = 100;

export function FitTitle({ id, className, children }: FitTitleProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const text = textRef.current;
    if (!wrap || !text) return;

    const fit = () => {
      text.style.fontSize = `${BASE_SIZE}px`;
      const textWidth = text.getBoundingClientRect().width;
      if (textWidth === 0) return;
      text.style.fontSize = `${(BASE_SIZE * wrap.clientWidth) / textWidth}px`;
    };

    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="fit-title-wrap">
      <h2 id={id} className={`fit-title ${className ?? ""}`}>
        <span ref={textRef} className="fit-title-text">
          {children}
        </span>
      </h2>
    </div>
  );
}
