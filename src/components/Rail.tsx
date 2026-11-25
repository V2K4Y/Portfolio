import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
import { Clock } from "./Clock";
import { ProfileLink } from "./ProfileLink";
import { ThemeToggle } from "./ThemeToggle";

function isVisible(element: HTMLElement) {
  return element.getClientRects().length > 0;
}

export function Rail() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  const closeMenu = (restoreFocus: boolean) => {
    returnFocus.current = restoreFocus;
    setOpen(false);
  };

  useEffect(() => {
    const main = document.getElementById("content");

    if (!open) {
      if (main) main.removeAttribute("inert");
      document.body.style.overflow = "";
      if (returnFocus.current) {
        menuButtonRef.current?.focus();
        returnFocus.current = false;
      }
      return;
    }

    if (main) main.setAttribute("inert", "");
    document.body.style.overflow = "hidden";

    const header = headerRef.current;
    const focusable = () => {
      if (!header) return [];
      return Array.from(
        header.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter(isVisible);
    };

    const nodes = focusable();
    const firstLink = nodes.find((element) => element.classList.contains("nav-link"));
    (firstLink ?? nodes[0])?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        returnFocus.current = true;
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 720) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
      document.getElementById("content")?.removeAttribute("inert");
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="bar">
        <a className="mark" href="#top">
          <span className="sr-only">Vivek Kumar Yadav, back to top</span>
          <span aria-hidden="true">VK</span>
        </a>
        <div className="bar-actions">
          <ThemeToggle theme={theme} onToggle={toggle} />
          <button
            ref={menuButtonRef}
            type="button"
            className="button menu-button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => (open ? closeMenu(false) : setOpen(true))}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="burger" data-open={open ? "true" : "false"} />
          </button>
        </div>
      </div>

      <div className="identity">
        <p className="identity-name">{profile.name}</p>
        <p className="identity-role">{profile.role}</p>
      </div>

      <nav
        id="site-nav"
        className={open ? "nav is-open" : "nav"}
        aria-label="Primary"
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
      >
        <div className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.id}
              className="nav-link"
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => closeMenu(false)}
            >
              <span className="nav-index">{item.index}</span>
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-foot">
          <ProfileLink href={`mailto:${profile.email}`}>{profile.email}</ProfileLink>
          <ProfileLink href={profile.github}>GitHub</ProfileLink>
          <ProfileLink href={profile.linkedin}>LinkedIn</ProfileLink>
          <Clock />
        </div>
      </nav>
    </header>
  );
}
