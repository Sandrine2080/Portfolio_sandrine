import style from "./nav.module.css";
import React, { useState, useEffect } from 'react';

const LIENS = [
    {id:"accueil", label: "Accueil"},
    {id:"projets", label: "Mes Projets"},
    {id:"apropos", label: "À propos"},
    {id:"contact", label: "Contact"},   
];

function Nav(){

    const[actif, setActif] = useState("accueil");
    const [ouvert, setOuvert] = useState(false);

    useEffect(() => {
        function mettreAJour() {
            let courant = LIENS[0].id;

            LIENS.forEach(({ id }) => {
            const el = document.getElementById(id);
            // la dernière section dont le haut est passé au-dessus de 40 % de l'écran
            if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
                courant = id;
            }
            });

            // tout en bas de la page : on active le dernier lien (Contact)
            if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
            courant = LIENS[LIENS.length - 1].id;
            }

            setActif(courant);
        }

        mettreAJour();
        window.addEventListener("scroll", mettreAJour, true);
        return () => window.removeEventListener("scroll", mettreAJour, true);
        }, []);
    return(
            <header className={style.navbar}>
                    <a href="#accueil" className= {style.logo}>SG<span className= {style.logo_dot}>.</span></a>
                    <button
                        className={`${style.burger} ${ouvert ? style.ouvert : ""}`}
                        onClick={() => setOuvert(!ouvert)}
                        aria-label="Menu">
                        <span></span><span></span><span></span>
                        </button>

                    <nav className={`${style.nav} ${ouvert ? style.ouvert : ""}`}>
                        <ul className={style.liens}>
                            {LIENS.map (({id, label})=>(
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    onClick={() => setOuvert(false)}
                                    className={actif === id ? style.actif : ""} >
                                    {label}
                                </a>
                            </li>
                            ))}
                        </ul>
                    </nav>
             </header>
    );
}

export default Nav;