import { Link } from 'react-router-dom';

export default function ProfileHeader({ detail = false }) {
  return (
    <>
      <a className="skip-link" href="#main-content">본문 바로가기</a>
      <header className={`profile-header ${detail ? 'detail-header' : ''}`}>
        <Link to="/" className="brand" aria-label="이상훈 홈"><strong>이상훈</strong><span>FULL STACK / JAVA · SPRING</span></Link>
        {detail ? <Link className="back-link" to="/#projects">← 프로젝트 목록으로</Link> : <nav aria-label="주요 메뉴"><a href="#projects">프로젝트</a><a href="#experience">경력</a><a href="#contact">연락처</a></nav>}
      </header>
    </>
  );
}
