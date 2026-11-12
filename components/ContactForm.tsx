"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_TOPICS, EMAIL } from "@/lib/content";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="phone">Phone number (optional)</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="organization">Organization (optional)</label>
          <input id="organization" name="organization" autoComplete="organization" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="interest">What would you like to connect with us about?</label>
        <select id="interest" name="interest" defaultValue={CONTACT_TOPICS[0]}>
          {CONTACT_TOPICS.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" />
      </div>
      <button type="submit" className="btn btn-primary">
        Send message
      </button>
      {sent ? (
        <p className="form-done" role="status">
          Prototype only. Messages are not sent yet — please email {EMAIL} directly.
        </p>
      ) : (
        <p className="form-note">We reply personally, usually within a few days.</p>
      )}
    </form>
  );
}
