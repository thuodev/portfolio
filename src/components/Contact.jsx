const contactLinks = [
  {
    label: "Email",
    value: "samcreations104@gmail.com",
    href: "mailto:samcreations104@gmail.com",
    mark: "@",
  },
  {
    label: "GitHub",
    value: "github.com/thuokariuki",
    href: "https://github.com/thuokariuki",
    mark: "GH",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/thuokariuki",
    href: "https://www.linkedin.com/in/thuokariuki",
    mark: "IN",
  },
];

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-shell container">
        <div className="contact-heading">
          <h2>
            Contact
            <span>let's build something.</span>
          </h2>
        </div>

        <div className="contact-grid">
          {contactLinks.map((link) => (
            <a
              className="contact-card"
              href={link.href}
              key={link.label}
              target={link.label === "Email" ? undefined : "_blank"}
              rel={link.label === "Email" ? undefined : "noopener noreferrer"}
            >
              <span className="contact-icon" aria-hidden="true">
                {link.mark}
              </span>
              <span className="contact-label">{link.label}</span>
              <span className="contact-value">{link.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
