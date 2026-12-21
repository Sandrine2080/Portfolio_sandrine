import gestionProjet from "../assets/GestionProjet.png"
import poulaillier from "../assets/Poulallier.png"
import hacker from "../assets/hackerLab.png"
import hackdev from "../assets/hacker_dev.png"
import proxi from "../assets/proxi_couv.png"





export const PROJETS = {
    design : [
        {
            id:1,
            titre : "Design System de gestion de projet",
            description : "Conception d'un design system cohérent et réutilisable pour une plateforme de gestion de projets, avec des composants UI et des styles standardisés.",
            technologies : ["Figma", "Components", "AutoLayout"],
            lien : "../../public/docs_projets/GestionProjets.pdf",
            image : gestionProjet,
            libelle : "Voir le projet"
        },

        {
            id:2,
            titre : "Design System de gestion de poulaillier",
            description : "Conception d'un Design System pour une plateforme de gestion de poulaillier avec des composants UI réutilisables et une interface cohérente au suivi des activités avicoles.",
            technologies : ["Figma", "Components", "AutoLayout"],
            lien : "../../public/docs_projets/Poulallier.pdf",
            image : poulaillier,
            libelle : "Voir le projet"
        },

        {
            id:3,
            titre : "Refonte de la page d'accueil de HackerLab",
            description : "Refonte UI de la page d'accueim du site HackerLab afin de moderniser son interface, d'améliorer sa hiérarchie visuelles et de proposer une expérience de navigation plus intuitive et attractive.",
            technologies : ["Figma", "UI Design"],
            lien : "https://www.figma.com/proto/NxymOpu0szAKkItxhUQWeu/Portfolio_projects?node-id=367-570&viewport=-331%2C-855%2C0.22&t=TU8RqE3Vmqq7X3Rk-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=243%3A1354&page-id=243%3A10",
            image : hacker,
            libelle : "Voir le projet"
        },

        {
            id:4,
            titre : "ProxiService – Connecter clients et prestataires",
            description : "Conception UI d'une plateforme intuitive facilitant la recherche de prestataires et la mise en relation avec des clients à la recherche de services adaptés à leurs besoins.",
            technologies : ["Figma", "UI Design"],
            lien : "../../public/docs_projets/ProxiService_maquette.pdf",
            image : proxi,
            libelle : "Voir le projet"
        }

    ],
    

    dev:[
        {
            id:5,
            titre : "HackerLab : refonte de Hacker News",
            description : "Refonte en français de la page d'accueil de Hacker News, d'après ma propre maquette. Un bouton « Avant » permet de comparer avec l'original.",
            technologies : ["React", "CSS3"],
            lien : "https://hackers-news-refonte.vercel.app/",
            image : hackdev,
            libelle : "Voir le site"
        }

    ]
}