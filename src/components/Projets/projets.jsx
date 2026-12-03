import React, { useState } from 'react';
import style from "./projets.module.css";
import Carte from "../Carte_projets/carte";
import Reveal from '../Apparition_scroll/reveal';
import { PROJETS } from "../../Data/projets";


    const ONGLETS = [
        {id:"design", label: "DESIGN UI/UX"},
        {id:"dev", label: "DEVELOPPEMENT WEB "}
 ];
   
//vide pour tester le message 
function Projets (){
    
    const [active, setActive] = useState("design");
    const liste = PROJETS [active];
  
    return(
        <section id='projets' className={style.projets}>
            <h2 className={style.titre}>Mes projets</h2>
            <p className={style.soustitre}> Du croquis à l'écran : mes réalisations</p>

      <div className={style.onglets}>
        {ONGLETS.map((o) => (
          <button
            key={o.id}
            className={active === o.id ? style.actif : ""}
            onClick={() => setActive(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>

      {liste.length === 0 ? (
        <p className={style.vide}>Bientôt de nouveaux projets ✨</p>
      ) : (
        <div className={style.grille}>

            {liste.map((p, i) => (
          <Reveal key={`${active}-${p.id}`} delai={i * 120}>
            <Carte {...p} />
          </Reveal>
        ))}
        </div>
      )}
      
        </section>
    );

  }
export default Projets;