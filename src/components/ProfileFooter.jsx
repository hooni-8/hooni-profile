import { contact } from "@data/portfolio";

export default function ProfileFooter() {
    return (
        <>
            <footer className="profile-footer">
                <span>이상훈 · Full Stack Developer</span>
                <span>© {new Date().getFullYear()} 이상훈 <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a></span>
            </footer>
        </>
    );
}
