import "./about.css";
import ContactCard from "../../layout/contactCard/ContactCard.jsx";

//TODO: här lägger vi in mer information om oss

function About() {
  return (
    <div className="about">
      <h1>Om oss</h1>
      <p>
        Vi som arbetar på M STHLM AB har lång erfarenhet inom redovisning och
        bokföring. Vårt mål är att hjälpa företag som ert med ekonomisk
        rapportering och skattehantering.
      </p>
      <p>
        Vi besitter stor kunskap och erfarenhet inom både offentlig och privat
        sektor, vilket gör att vi kan erbjuda ett brett spektrum av tjänster.
      </p>
      <p>
        Vårt mål är att erbjuder helt digitala lösningar för bokföring och
        ekonomisk rapportering för att underlägga både ert och vår vardag och
        samtidigt hålla nere på kostnader.
      </p>

      <h2>Vårt team</h2>
      <div className="contact-cards">
        <ContactCard
          image="./src/assets/Sari.jpg"
          name="Sari Mötö"
          phone="070-111 22 33"
          email="sari@msthlm.com"
        />
        <ContactCard
          image="./src/assets/Eva.jpg"
          name="Eva Johansson"
          phone="070-444 55 66"
          email="eva@msthlm.com"
        />
        <ContactCard
          image="./src/assets/Ida2.jpg"
          name="Ida Lindström"
          phone="070-777 88 99"
          email="ida@msthlm.com"
        />
      </div>
    </div>
  );
}

export default About;
