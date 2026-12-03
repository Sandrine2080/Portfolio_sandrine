import gestionProjet from "../assets/GestionProjet.png"
import poulaillier from "../assets/Poulallier.png"
import hacker from "../assets/hackerLab.png"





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
            lien : "https://www.figma.com/proto/NxymOpu0szAKkItxhUQWeu/Portfolio_projects?node-id=327-10&viewport=-456%2C130%2C0.19&t=GnFTENgDPTByEf41-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=327%3A10&page-id=243%3A10",
            image : hacker,
            libelle : "Voir le projet"
        }
    ],
    

    dev:[

    ]
}