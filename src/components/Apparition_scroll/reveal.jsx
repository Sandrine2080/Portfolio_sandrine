import { useEffect, useRef, useState } from "react";
import style from "./reveal.module.css";

export default function Reveal({ children, delai = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();   // on n'anime qu'une seule fois
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${style.reveal} ${visible ? style.visible : ""}`}
      style={{ transitionDelay: `${delai}ms` }}
    >
      {children}
    </div>
  );
}