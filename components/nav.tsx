import { profile } from "@/content/profile";
import ThemeToggle from "./theme-toggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

/**
 * Top bar: name, section links, theme switch and resume. On phones the links
 * drop to their own full-width row, so every section stays one tap away.
 */
export default function Nav() {
  return (
    <header className="wrap">
      <nav className="nav" aria-label="Main">
        <a className="brand" href="#main">
          {profile.name}
        </a>
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <ThemeToggle />
          <a className="pill" href={profile.resumeUrl} download>
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
