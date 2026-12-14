import React from 'react';

import { projects } from "@data/portfolio";

import ProjectCard from "@pages/components/ProjectCard";

export default function Section_2() {
    return (
        <section id="projects" className="page-section" aria-labelledby="projects-title" tabIndex={-1}>
            <div className="section-heading project-heading">
                <div>
                    <p className="eyebrow">PROJECTS</p>
                    <h2 id="projects-title">전체 프로젝트</h2>
                    <p>서비스 구축부터 운영·개선까지, 직접 참여한 프로젝트입니다.</p>
                </div>
                <span className="project-count">{String(projects.length).padStart(2, '0')} PROJECTS</span>
            </div>
            <div className="project-grid">
                {projects.map(project => <ProjectCard key={project.id} project={project}/>)}
            </div>
        </section>
    );
}
