import { Link, useParams } from 'react-router-dom';
import ProfileHeader from '../components/ProfileHeader';
import TechTags from '../components/TechTags';
import { aiServices, projects } from '../data/portfolio';

export function NotFound() {
  return (
    <div className="site-shell detail-shell">
      <ProfileHeader detail />
      <main id="main-content" className="not-found" tabIndex={-1}>
        <p className="eyebrow">404</p>
        <h1>페이지를 찾을 수 없습니다.</h1>
        <p>주소를 확인하거나 전체 프로젝트에서 다시 찾아주세요.</p>
        <Link className="button button-primary" to="/#projects">전체 프로젝트 보기</Link>
      </main>
    </div>
  );
}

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
  const hasServices = Boolean(project.subProjects);
  const contributions = hasServices ? project.subProjects.flatMap(service => service.tasks) : project.tasks;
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
        {hasServices && (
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
        <DetailSection number={hasServices ? '04' : '03'} label="TECHNOLOGY" title="사용 기술">
          <TechTags tags={project.tags} />
        </DetailSection>
        {hasServices && (
          <aside className="participation">
            <p className="eyebrow">추가 참여</p>
            <h2>대한민국 소프트웨어 대전 2024</h2>
            <p>2024.12.03 — 2024.12.05 · 전시 부스 운영 및 서비스 시연 참여</p>
          </aside>
        )}
      </main>
    </div>
  );
}
