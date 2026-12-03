import style from "./contact.module.css"
import React, { useState } from 'react';
import { FaWhatsapp, FaInstagram, FaGithub, FaFacebook } from "react-icons/fa";

const NUMERO = "22962271631"; 

const RESEAUX = [
  { nom: "Instagram", icone: <FaInstagram />, lien: "https://www.instagram.com/sandrinegaffan?avpt=MWNxNDc1eTR4enhmcg==" },
  { nom: "GitHub", icone: <FaGithub />, lien: "https://github.com/Sandrine2080" },
  { nom: "Facebook", icone: <FaFacebook />, lien: "https://www.facebook.com/prisca.gfn" },
];

function Contact(){

    const [nom, setNom] = useState("");
  const [prenoms, setPrenoms] = useState("");
  const [message, setMessage] = useState("");

  function envoyer(e) {
    e.preventDefault();
    const texte = `Bonjour, je suis ${prenoms} ${nom}.\n\n${message}`;
    window.open(
      `https://wa.me/${NUMERO}?text=${encodeURIComponent(texte)}`,
      "_blank"
    );
  }

    return(
        <section id="contact">
             <h2 className= {style.titre}>Contact</h2>
             <p className={style.soustitre}>Construisons quelque chose ensemble</p>

      <form className={style.form} onSubmit={envoyer}>
        <input
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          placeholder="Prénoms"
          value={prenoms}
          onChange={(e) => setPrenoms(e.target.value)}
          required
        />
        <textarea
          placeholder="Votre message"
          rows="5"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit" className={style.bouton}>
          <FaWhatsapp /> Me contacter sur WhatsApp
        </button>
      </form>

      <div className={style.reseaux}>
        {RESEAUX.map((r) => (
          <a key={r.nom} href={r.lien} target="_blank" rel="noreferrer" aria-label={r.nom}>
            {r.icone}
          </a>
        ))}
      </div>
        </section>
    );
}

export default Contact;