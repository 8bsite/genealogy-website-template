'use client';

import { useState, type FormEvent } from 'react';

const EMAIL = 'hello@kinfold.example';
const COPIED = 'Email address copied';
const SENT = 'Thank you. Your note is on the reading room desk and we will reply within two working days.';

/**
 * The contact details and the enquiry form. The form only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive notes, post `new FormData(form)` to your endpoint (Formspree, a route handler on a server build, your own API)
 * inside submit(), or remove the form.
 */
export default function ContactTable() {
  const [status, setStatus] = useState('');

  const copy = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(EMAIL).then(() => setStatus(COPIED), () => {});
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus(SENT);
    form.reset();
  };

  return (
    <div className="contact__table">
      <dl className="contact__rows">
        <div className="contact__row">
          <dt className="m-text-3">Email</dt>
          <dd>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@kinfold.example">hello@kinfold.example</a>
            <button className="contact__copy m-btn-2" type="button" aria-label="Copy the email address" data-copy={EMAIL} data-done={COPIED} onClick={copy}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="8" y="8" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M5 15V4h11" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </dd>
        </div>
        <div className="contact__row">
          <dt className="m-text-3">Phone</dt>
          <dd>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441904000000">01904 000 000</a>
          </dd>
        </div>
        <div className="contact__row">
          <dt className="m-text-3">Visit</dt>
          <dd className="m-text">1 Example Lane, York YO1 0AA</dd>
        </div>
      </dl>
      <form data-8b-placeholder="form" className="contact__form" action="#" method="post" data-sent={SENT} onSubmit={submit}>
        <div className="m-field">
          <label className="m-field__label" htmlFor="contact-scope">Looking for</label>
          <select className="m-field__control" id="contact-scope" name="scope">
            <option>One line back</option>
            <option>Four generations</option>
            <option>The whole tree</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div className="m-field">
          <label className="m-field__label" htmlFor="contact-name">Your name</label>
          <input className="m-field__control" id="contact-name" name="name" type="text" autoComplete="name" placeholder="Ruth Marr" required />
        </div>
        <div className="m-field">
          <label className="m-field__label" htmlFor="contact-email">Email</label>
          <input className="m-field__control" id="contact-email" name="email" type="email" autoComplete="email" placeholder="ruth@example.com" required />
        </div>
        <div className="m-field">
          <label className="m-field__label" htmlFor="contact-message">Who and where</label>
          <textarea className="m-field__control" id="contact-message" name="message" rows={4} placeholder="Names, places, rough dates, family stories" />
        </div>
        <div className="contact__send">
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Send the note</span>
          </button>
          {" "}
          <p className="contact__status m-text" role="status" aria-live="polite">{status}</p>
        </div>
      </form>
    </div>
  );
}
