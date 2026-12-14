
import ProfileHeader from '@components/ProfileHeader';
import ProfileFooter from '@components/ProfileFooter';
import Section1 from "@pages/section/Section_1";
import Section2 from "@pages/section/Section_2";
import Section3 from "@pages/section/Section_3";
import Section4 from "@pages/section/Section_4";
import Section5 from "@pages/section/Section_5";

export default function Home() {
  return (
    <div className="site-shell">
      <ProfileHeader />

      <main id="main-content" tabIndex={-1}>
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
      </main>

      <ProfileFooter />
    </div>
  );
}
