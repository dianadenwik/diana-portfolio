// Contact.tsx — форма для звʼязку

function Contact() {
  return (
    <section className="contact">
      <h2>Get in Touch</h2>

      <form id="contact-form" className="form">

        {/* label htmlFor замість for — бо for зарезервоване слово в JS */}
        <label htmlFor="name">Name:*</label>
        {/* input самозакривний — <input /> */}
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Email:*</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="example@domain.com"
          required
        />

        <label htmlFor="message">Message:*</label>
        {/* textarea — не самозакривний, має закриваючий тег */}
        <textarea
          id="message"
          name="message"
          placeholder="Enter your message"
          required
        ></textarea>

        <p><small>* Required fields</small></p>

        <button type="submit">Send</button>
      </form>

      <div id="form-message"></div>
    </section>
  );
}

export default Contact;