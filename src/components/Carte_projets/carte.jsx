import style from "./carte.module.css";


function Carte({titre, description, technologies=[], image, lien, libelle ="Voir le projet"}){
    const COULEURS = {
    HTML_CSS: "#e15c0e",
    Figma: "#fc7100",
    Illustrator: "#FF9A00",
    React: "#07a339",
    JavaScript: "#F7DF1E",
    Flutter: "#54C5F8",
    Blender: "#EA7600",
    CSS3: "#fffb00",
    };

    return(
        <article className={style.carte}>
            <img src= {image} className={style.image} alt={titre} />

            <div className={style.voile}>
                <h3>{titre}</h3>
                <div className={style.details}>
                    <p className={description}>{description}</p>
                    <ul className={style.techs}>
                        {technologies.slice(0, 3).map((t) => {
                            const c = COULEURS[t] || "#2DD4BF";
                            return(
                                <li key={t} style={{color:c, borderColor:c, background: c + "22"}} >
                                    {t}
                                </li>
                            );
                        })}
                    </ul>
                        <a href={lien} tager = "_blank" rel="noreferrer" className= {style.bouton}>{libelle}</a>
                </div>
            </div>
        </article>
    );
}

export default Carte;