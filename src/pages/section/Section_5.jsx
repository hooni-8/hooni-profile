import React from 'react';

import { contact } from "@data/portfolio";

export default function Section_5() {

    return (
        <section id="contact" className="contact-section" tabIndex={-1}>
            <p className="eyebrow">CONTACT</p>
            <h2>함께 해결할 문제가 있다면,<br/>편하게 이야기 나눠요.</h2>
            <div className="contact-links">
                <a href={`mailto:${contact.email}`}>{contact.email} <span aria-hidden="true">↗</span></a>
                <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
                <a href={contact.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
        </section>
    );
};
