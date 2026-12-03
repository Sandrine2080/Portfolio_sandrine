import style from "./apropos.module.css"
import photo from "../../assets/profil.jpg";

function APropos(){

    const skills = ["Figma", "UI/UX", "React", "HTML/CSS", "Blender", "Flutter", "GitLab", "AfterEffect", "Github"];

    return (
        <section id="apropos" className={style.section}>
            <div className="texte">
                <h2 className={style.titre}> À propos </h2>
                <p>Je suis <strong>Sandrine GAFFAN</strong>, étudiante en licence d'Internet et Multimédia. Passionnée par la
                    création numérique, je combine deux expertises complémentaires : le <strong>Design UI/UX</strong>,
                    pour concevoir des interfaces élégantes et pensées pour l'utilisateur, et le <strong>Développement
                    web</strong>, pour donner vie à ces idées en code.</p>
                <p>Que ce soit le prototypage sous Figma, et/ou l'intégration HTML/CSS et JavaScript, 
                    j'aime mener un projet de sa première esquisse jusqu'à sa mise en ligne.</p>
                <p>Curieuse, rigoureuse et disciplinée, je recherche constamment à progresser et à relever de nouveaux défis
                    créatifs.</p>

                <ul className={style.skills}>
                    {skills.map((s) => (
                    <li key={s} className={style.pastille}>{s}</li>
                    ))}
                </ul>

            </div>

             <div className={style.photoBox}>
                <img src= {photo} alt="Sandrine Gaffan" />
            </div>
        </section>

    );
}

export default APropos;