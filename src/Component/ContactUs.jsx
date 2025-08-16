import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./ContactUs.css"; // استدعاء ملف CSS

const ContactUs = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_hob0ngg", "template_nav2gdo", form.current, {
        publicKey: "b10TeQHvOmoqCFJOT",
      })
      .then(
        () => {
          alert("✅ Message Sent Successfully!");
        },
        (error) => {
          alert("❌ Failed... " + error.text);
        }
      );
  };

  return (
    <div className="contact-container">
      <div className="contact-card">
        <h2>Contact Me</h2>
        <form ref={form} onSubmit={sendEmail}>
          <label>Name</label>
          <input type="text" name="user_name" placeholder="Enter your name" />

          <label>Email</label>
          <input type="email" name="user_email" placeholder="Enter your email" />

          <label>Message</label>
          <textarea name="message" placeholder="Write your message..." />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
