import { useState } from "react";
import "./contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    orgnr: "",
    email: "",
    phone: "",
    website: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Tack, Formuläret har nu skickats och vi återkommer inom kort!");
    setForm({
      name: "",
      company: "",
      orgnr: "",
      email: "",
      phone: "",
      website: "",
      message: "",
    });
  };

  return (
    <div className="contact">
      <h1>Kontakt</h1>
      <p>Du kan via detta formulär kontakta oss så återkommer vi inom kort.</p>

      <form onSubmit={handleSubmit} className="contact-form">
        <input
          name="name"
          placeholder="Namn: "
          required
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="company"
          placeholder="Företag: "
          required
          value={form.company}
          onChange={handleChange}
        />
        <input
          name="orgnr"
          placeholder="Org.Nr: "
          required
          value={form.orgnr}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="E-postadress: "
          required
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Tel: "
          required
          value={form.phone}
          onChange={handleChange}
        />
        <input
          name="website"
          placeholder="Hemsida (frivilligt)"
          value={form.website}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Meddelande (max 1200 tecken)"
          maxLength={1200}
          required
          value={form.message}
          onChange={handleChange}
        />
        <button type="submit">Skicka</button>
      </form>
    </div>
  );
}

export default Contact;
