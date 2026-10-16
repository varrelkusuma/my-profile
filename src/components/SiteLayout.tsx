import { Link } from "@tanstack/react-router";
import { MapPin, Mail, Linkedin, FileUser, GraduationCap } from "lucide-react";
import type { ReactNode } from "react";
import profilePic from '../assets/profile.jpg';

const navItems = [
  { to: "/", label: "Homepage" },
  { to: "/about", label: "About Me" },
  { to: "/projects", label: "Projects" },
  { to: "/publications", label: "Publications" },
  { to: "/honors", label: "Honors" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-40">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap gap-x-7 gap-y-2 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-muted-foreground hover:text-foreground no-underline transition-colors"
              activeProps={{ className: "text-foreground font-semibold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Two-column layout */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-10 md:gap-14">
        <aside className="md:sticky md:top-24 md:self-start">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-44 h-44 rounded-full bg-muted overflow-hidden border-4 border-background shadow-md mb-5 flex items-center justify-center">
              <img 
                src={profilePic} 
                alt="Profile photo"
                className="w-full h-full object-cover" 
              />
            </div>
            <h1 className="text-2xl font-serif font-semibold mb-2">Al Varrel Putra Kusuma</h1>
            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
              Research Postgraduate at Imperial College London.
            </p>
            <ul className="space-y-2 text-sm w-full">
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>London, United Kingdom</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-muted-foreground" />
                <a href="mailto:varrelkusuma@proton.me">Email</a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 shrink-0 text-muted-foreground" />
                <a href="https://linkedin.com/in/varrelkusuma/" target="_blank" rel="noreferrer">LinkedIn</a>
              </li>
              <li className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 shrink-0 text-muted-foreground" />
                <a href="https://scholar.google.com/citations?hl=en&user=LqLHUXIAAAAJ" target="_blank" rel="noreferrer">Google Scholar</a>
              </li>
              <li className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 shrink-0 text-muted-foreground" />
                <a href="https://www.semanticscholar.org/author/Al-Varrel-Putra-Kusuma/2510261175" target="_blank" rel="noreferrer">Semantic Scholar</a>
              </li>
              <li className="flex items-center gap-2">
                <FileUser className="w-4 h-4 shrink-0 text-muted-foreground" />
                <a href="https://drive.google.com/file/d/1Mu1zRhN8ewCUi2-WhFlNFHYhQv6qfH-p/view?usp=sharing" target="_blank" rel="noreferrer">CV</a>
              </li>
            </ul>
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>

      <footer className="max-w-6xl mx-auto px-6 py-10 mt-10 border-t border-border text-xs text-muted-foreground text-center">
        © {new Date().getFullYear()}. Al Varrel Putra Kusuma. Template inspired by academic personal pages.
      </footer>
    </div>
  );
}
