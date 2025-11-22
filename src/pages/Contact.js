import { useEffect } from "react";
import "./Contact.css"; // Import animation styles

function Contact() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static-bundles.visme.co/forms/vismeforms-embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="contact-page">
      <div className="contact-container animate-fade">
        <div
          className="visme_d"
          data-title="Business Contact Form"
          data-url="g0ongn9x-business-contact-form"
          data-domain="forms"
          data-full-page="false"
          data-min-height="500px"
          data-form-id="156113"
        ></div>
      </div>
    </div>
  );
}

export default Contact;
