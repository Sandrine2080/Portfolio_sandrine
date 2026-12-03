import { useEffect, useRef } from "react";
import style from "./fond.module.css";

const SYMBOLES = ["</>", "{ }", "#", "✦", "( )", "<>", "UI", "◆", "=>", "01", "UX", "%", "▶","◯","■", "∅","⋕","Å","Đ","Ę","Ĭ","Ñ","Ŗ","Ş"];

// calculé une seule fois : les positions ne changent pas à chaque affichage
const ITEMS = SYMBOLES.map((s, i) => ({
  s,
  left: Math.random() * 90 + 2,          // position horizontale en %
  top: Math.random() * 90 + 2,           // position verticale en %
  taille: Math.random() * 1.5 + 1.2,     // taille en rem
  duree: Math.random() * 8 + 8,          // durée du flottement en secondes
  delai: -Math.random() * 10,            // négatif : l'animation est déjà en cours
  profondeur: Math.random() * 1.5 + 0.5, // réaction à la souris
  couleur: i % 2 === 0 ? "#7C3AED" : "#2DD4BF",
}));

export default function Fond() {
  const ref = useRef(null);

  useEffect(() => {
    function bouger(e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;   // de -1 à 1
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      ref.current.style.setProperty("--mx", x);
      ref.current.style.setProperty("--my", y);
    }
    window.addEventListener("mousemove", bouger);
    return () => window.removeEventListener("mousemove", bouger);
  }, []);

  return (
    <div ref={ref} className={style.fond} aria-hidden="true">
      {ITEMS.map((it, i) => (
        <span
          key={i}
          className={style.position}
          style={{ left: `${it.left}%`, top: `${it.top}%`, "--p": it.profondeur }}
        >
          <span
            className={style.symbole}
            style={{
              fontSize: `${it.taille}rem`,
              color: it.couleur,
              animationDuration: `${it.duree}s`,
              animationDelay: `${it.delai}s`,
            }}
          >
            {it.s}
          </span>
        </span>
      ))}
    </div>
  );
}