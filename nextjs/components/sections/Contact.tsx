import type { CSSProperties } from 'react';
import ContactTable from '@/components/ui/ContactTable';

/** contact: enquiry sheet: reply time, heading, email with copy button, phone, address and a short form */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="contact__sheet l-sheet m-surface-4">
        <div className="contact__head">
          <p className="contact__slip m-slip m-text-3" data-8b-motion="settle" style={{ '--settle-rotate-from': "-7deg", '--settle-rotate-to': "-2deg" } as CSSProperties} data-8b-enter="90%">Reply within two working days</p>
          <h2 className="contact__title m-text-2" id="contact-title">Open a case</h2>
          <p className="m-text-5">Tell us who you are looking for. We reply with what is realistic for your family and what it would cost.</p>
        </div>
        <ContactTable />
        {" "}
        <span className="contact__ghost m-ghost-4" aria-hidden="true" data-8b-motion="press">Write</span>
      </div>
    </section>
  );
}
