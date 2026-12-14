import {Link} from "react-router-dom";
import ProfileHeader from '@components/ProfileHeader';

export default function NotFound() {
    return (
        <div className="site-shell detail-shell">
            <ProfileHeader detail/>
            <main id="main-content" className="not-found" tabIndex={-1}>
                <p className="eyebrow">404</p>
                <h1>페이지를 찾을 수 없습니다.</h1>
                <p>주소를 확인하거나 전체 프로젝트에서 다시 찾아주세요.</p>
                <Link className="button button-primary" to="/#projects">전체 프로젝트 보기</Link>
            </main>
        </div>
    );
}