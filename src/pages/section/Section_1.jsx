import React from 'react';

export default function section_1() {

    return (
        <section className="hero" aria-labelledby="profile-title">
            <div className="hero-copy">
                <p className="eyebrow">FULL STACK DEVELOPER</p>
                <h1 id="profile-title">이상훈</h1>
                <p className="hero-role">Java/Spring 기반 풀스택 개발자</p>
                <p className="hero-description">
                    사용자 화면부터 서버와 데이터까지 연결하고,<br className="desktop-break"/> 서비스 구축 이후의 운영과 개선까지 함께합니다.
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
    );
}
