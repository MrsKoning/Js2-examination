import "./contactCard.css";

function ContactCard({ image, name, phone, email }) {
  return (
    <div className="contact-card">
      <img src={image} alt={name} className="contact-img" />

      <div className="contact-info">
        <h3>{name}</h3>
        <p>📞 {phone}</p>
        <p>📧 {email}</p>
      </div>
    </div>
  );
}

export default ContactCard;
