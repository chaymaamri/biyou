import { useState } from "react";
import { api } from "../api.js";
import { SHOP } from "../config.js";

function Contact() {
  const emptyForm = { name: "", email: "", subject: "", message: "" };
  const [form, setForm] = useState(emptyForm);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccess("");
    setError("");
    try {
      const data = await api("/messages", "POST", form);
      setSuccess(data.message);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container contact">
      <div>
        <h1>Contact</h1>
        <p>Une question sur un bijou ou une commande ? Écrivez-nous, nous répondons rapidement.</p>
        <p><strong>Téléphone :</strong> {SHOP.phone}</p>
        <p><strong>Email :</strong> {SHOP.email}</p>
        <p><strong>Adresse :</strong> {SHOP.address}</p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        {success && <p className="alert alert-success">{success}</p>}
        {error && <p className="alert alert-error">{error}</p>}
        <label>Nom
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>Sujet
          <input name="subject" value={form.subject} onChange={handleChange} />
        </label>
        <label>Message
          <textarea name="message" value={form.message} onChange={handleChange} rows="5" required />
        </label>
        <button className="btn">Envoyer</button>
      </form>
    </div>
  );
}

export default Contact;
