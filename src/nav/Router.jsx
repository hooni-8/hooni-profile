import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from '../pages/Home';
import ProjectDetail from '../pages/ProjectDetail';
import NotFound from '@nav/NotFound';

export default function Router() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = pathname === '/' ? '이상훈 | Full Stack Developer' : '프로젝트 상세 | 이상훈';
    const target = document.getElementById(hash ? hash.slice(1) : 'main-content');
    if (hash && target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    target?.focus({ preventScroll: true });
  }, [pathname, hash, key]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/:projectId" element={<ProjectDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
