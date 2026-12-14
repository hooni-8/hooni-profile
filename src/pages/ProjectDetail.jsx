import { useParams } from 'react-router-dom';
import ProfileHeader from '@components/ProfileHeader';
import TechTags from '@components/TechTags';
import { aiServices, projects } from '@data/portfolio';

import NotFound from '@nav/NotFound';

function DetailSection({ number, label, title, children }) {
  return (
    <section className="detail-section">
      <p className="eyebrow">{number} / {label}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectDetail() {
  const { projectId } = useParams();

  const index = projects.findIndex(project => String(project.id) === projectId);

  if (index === -1) return <NotFound />;

  const project = projects[index];

  const contributions = project.hasServices ? project.subProjects.flatMap(service => service.tasks) : project.tasks;


  return (
    <div className="site-shell detail-shell">
      <ProfileHeader detail />

      <main id="main-content" className="detail-main" tabIndex={-1}>
        <div className="detail-intro">
          <p className="eyebrow">PROJECT / {String(index + 1).padStart(2, '0')}</p>
          <h1>{project.title}</h1>
          <p className="detail-subtitle">{project.summary}</p>
          <dl className="project-metadata">
            <div className="metadata-period"><dt>PERIOD</dt><dd>{project.detailPeriod}</dd></div>
            <div><dt>ROLE</dt><dd>{project.role}</dd></div>
            <div><dt>TEAM</dt><dd>{project.teamSize}명</dd></div>
          </dl>
        </div>

        <DetailSection number="01" label="OVERVIEW" title="프로젝트 소개">
          <p>{project.description}</p>
        </DetailSection>

        <DetailSection number="02" label="CONTRIBUTION" title="주요 업무 및 기여">
          <ul className="contribution-list">{contributions.map(task => <li key={task}>{task}</li>)}</ul>
        </DetailSection>

        {project.hasServices && (
          <DetailSection number="03" label="AI SERVICES" title="하위 서비스 3종">
            <div className="service-grid">
              {aiServices.map(service => (
                <article className="service-card" key={service.name}>
                  <p className="eyebrow">{service.name}</p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </DetailSection>
        )}

        <DetailSection number={project.hasServices ? '04' : '03'} label="TECHNOLOGY" title="사용 기술">
          <TechTags tags={project.tags} />
        </DetailSection>

        {project.hasServices && (
            <aside className="participation">
              <p className="eyebrow">추가 참여</p>
              {project.participation.map(participation => (
                  <>
                    <h2 className="title">{participation.title}</h2>
                    <p className="description">{participation.description}</p>
                  </>
              ))}
            </aside>
        )}

      </main>

    </div>
  );
}
