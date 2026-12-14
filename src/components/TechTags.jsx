export default function TechTags({ tags }) {
  return <ul className="tech-tags" aria-label="사용 기술">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>;
}
