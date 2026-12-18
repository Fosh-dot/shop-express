import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Contact form submission will be connected to the backend.
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-intro">
        <h1>Do you have a question?</h1>

        <p>
          Our dedicated support team is here to help! Just send us a message
          below or reach out to us by email. Our team usually responds within 24
          hours.
        </p>
      </section>

      <section className="contact-form-section">
        <h2>Contact Us</h2>

        {submitted ? (
          <div className="contact-success">
            <h3>Thank you for reaching out!</h3>
            <p>Your message has been received by the form.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={formData.phone}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Comment"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="contact-submit">
              Send
            </button>
          </form>
        )}
      </section>
    </main>
  );
};

export default Contact;
