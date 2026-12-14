import React from 'react';

import { careers } from "@data/portfolio";

import SectionHeading from "@pages/components/SectionHeading";

export default function Section_3() {

    return (
        <section id="experience" className="page-section" tabIndex={-1}>
            <SectionHeading eyebrow="EXPERIENCE" title="경력">서비스 구축부터 운영·개선까지 이어온 경험</SectionHeading>
            <div className="career-grid">
                {careers.map(career => (
                    <article className="career-card" key={career.company}>
                        <div className="career-heading"><h3>{career.company}</h3><span>{career.period}</span></div>
                        <p className="career-role">Full Stack Developer</p>
                        <p>{career.summary}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
