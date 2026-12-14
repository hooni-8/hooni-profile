import TechTags from "@components/TechTags";
import {Link} from "react-router-dom";

export default function ProjectCard({ project }) {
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