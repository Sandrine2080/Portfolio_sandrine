import { useState, useEffect} from "react";

export default function useEcriture(texte, vitesse = 60, demarrer = true)
{
    const [affiche, setAffiche] = useState("");

    useEffect(() => {
        if (!demarrer) return;
        let i = 0;
        const id = setInterval(()=>{
            i++;
            setAffiche (texte.slice (0,i));
            if(i >= texte.length) clearInterval(id);
        }, vitesse);
        return()=>clearInterval(id); 
    }, [texte, vitesse, demarrer]);

    return affiche;
}