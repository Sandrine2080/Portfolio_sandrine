import style from "./hero.module.css"; 
import useEcriture from "../../hooks/useEcriture";
import useTitres from "../../hooks/useTitres";

function Hero(){
    const TITRES =
    [ "Du pixel à la ligne de code.",
        "Des interfaces pensées pour être belles et utiles.",
        "Je dessine des interfaces puis je les codes.",
    ];
    const SOUS_TITRE = "Designeur UI/UX & Développeuse web, entre créativité et code.";
    

    const titre = useTitres (TITRES, 70, 1500);
    const sousTitre = useEcriture(SOUS_TITRE, 70);
    
    return(

        <div className={style.section}>
            <section id="accueil" className={style.hero}>
                <div className={style.blobViolet}></div>
                <div className={style.blobMenthe}></div>

                <div className={style.contenu}>
                    <h1 className= {style.titre}>{titre}</h1>
                    <p className= {style.sousTitre}>{sousTitre}</p>

                    <div className={style.boutons}>
                        <a href="#projets" className={style.btnPrincipal}> Voir mes projets</a>
                        <a href="#contact" className={style.btnSecondaire}> Me contacter</a>

                    </div>

                </div>
                    

            </section>
        </div>
    );

}

export default Hero;