import React from 'react';

import { capabilities } from "@data/portfolio";

import SectionHeading from "@pages/components/SectionHeading";

export default function Section_4() {

    return (
        <section className="page-section">
            <SectionHeading eyebrow="CAPABILITIES" title="기술은 경험과 함께."/>
            <div className="capability-grid">
                {capabilities.map(capability => (
                    <article className="capability-card" key={capability.title}>
                        <h3>{capability.title}</h3>
                        <ul>{capability.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
