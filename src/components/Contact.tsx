import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(fields: FormData): FormErrors {
    const newErrors: FormErrors = {};

    if (!fields.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!fields.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!fields.email.includes("@")) {
      newErrors.email = "Email must contain @.";
    }

    if (!fields.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (fields.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    return newErrors;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const updated = { ...formData, [e.target.name]: e.target.value };
    setFormData(updated);

    if (errors[e.target.name as keyof FormErrors]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setErrors({});

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  }

  return (
    <section className="contact">
      <h2>Get in Touch</h2>

      {submitted && (
        <p className="success-message">
          Thanks for reaching out! I'll get back to you soon.
        </p>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Name:*</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div>
          <label htmlFor="email">Email:*</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@domain.com"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div>
          <label htmlFor="message">Message:*</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Enter your message"
          />
          {errors.message && <span className="error">{errors.message}</span>}
        </div>

        <p>
          <small>* Required fields</small>
        </p>

        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default Contact;
