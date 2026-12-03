import { useState, useEffect } from "react";

export default function useTitres(textes, vitesse = 70, pause = 1500) {
  const [index, setIndex] = useState(0);   // quel titre
  const [nb, setNb] = useState(0);         // combien de lettres visibles
  const [efface, setEfface] = useState(false);

  useEffect(() => {
    const texte = textes[index];
    let delai = efface ? vitesse / 2 : vitesse;

    if (!efface && nb === texte.length) delai = pause;
    if (efface && nb === 0) delai = 300;

    const id = setTimeout(() => {
      if (!efface && nb === texte.length) {
        setEfface(true);                       // titre fini, on efface
      } else if (efface && nb === 0) {
        setEfface(false);
        setIndex((index + 1) % textes.length); // titre suivant
      } else {
        setNb(nb + (efface ? -1 : 1));         // une lettre en plus ou en moins
      }
    }, delai);

    return () => clearTimeout(id);
  }, [nb, efface, index, textes, vitesse, pause]);

  return textes[index].slice(0, nb);
}