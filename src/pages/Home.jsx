import { Link } from 'react-router-dom';
import ProfileHeader from '../components/ProfileHeader';
import TechTags from '../components/TechTags';
import { capabilities, careers, contact, projects } from '../data/portfolio';

function ProjectCard({ project }) {
  return (
    <Link className="project-card" to={`/projects/${project.id}`} aria-label={`${project.title} 상세 보기`}>
      <div className="project-card-date">
        <span>{project.period}</span>
        {project.current && <span className="status-badge">진행 중</span>}
      </div>
      <h3>{project.title}</h3>
      <p className="project-role">{project.role}</p>
      <p className="project-summary"><strong>핵심 기여</strong>{project.summary}</p>
      <TechTags tags={[...project.tags.slice(0, 4), ...(project.tags.length > 4 ? [`+${project.tags.length - 4}`] : [])]} />
      <span className="card-action">상세 보기 <span aria-hidden="true">↗</span></span>
    </Link>
  );
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="site-shell">
      <ProfileHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="profile-title">
          <div className="hero-copy">
            <p className="eyebrow">FULL STACK DEVELOPER</p>
            <h1 id="profile-title">이상훈</h1>
            <p className="hero-role">Java/Spring 기반 풀스택 개발자</p>
            <p className="hero-description">
              사용자 화면부터 서버와 데이터까지 연결하고,<br className="desktop-break" /> 서비스 구축 이후의 운영과 개선까지 함께합니다.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">프로젝트 보기 <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href="#contact">연락하기</a>
            </div>
          </div>
          <aside className="focus-card" aria-label="핵심 기술">
            <p className="eyebrow">CORE FOCUS</p>
            <h2>화면 · 서버 · 데이터</h2>
            <div><span>BACKEND</span><p>Java · Spring · MyBatis</p></div>
            <div><span>FRONTEND</span><p>Vue · React · JSP</p></div>
          </aside>
        </section>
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
            {projects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>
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
        <section className="page-section">
          <SectionHeading eyebrow="CAPABILITIES" title="기술은 경험과 함께." />
          <div className="capability-grid">
            {capabilities.map(capability => (
              <article className="capability-card" key={capability.title}>
                <h3>{capability.title}</h3>
                <ul>{capability.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="contact-section" tabIndex={-1}>
          <p className="eyebrow">CONTACT</p>
          <h2>함께 해결할 문제가 있다면,<br />편하게 이야기 나눠요.</h2>
          <div className="contact-links">
            <a href={`mailto:${contact.email}`}>{contact.email} <span aria-hidden="true">↗</span></a>
            <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <footer className="profile-footer">
        <span>이상훈 · Full Stack Developer</span>
        <span>© {new Date().getFullYear()} 이상훈 <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a></span>
      </footer>
    </div>
  );
}
