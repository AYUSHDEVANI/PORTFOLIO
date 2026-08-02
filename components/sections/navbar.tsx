"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "PROJECTS", href: "#projects", id: "projects" },
  { label: "EXPERIENCE", href: "#experience", id: "experience" },
  { label: "SKILLS", href: "#skills", id: "skills" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    [...NAV_ITEMS.map((item) => item.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const contactActive = activeSection === "contact";

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-fit">
      <div className="linear-nav rounded-full px-2 py-2 flex items-center gap-1">
        <div className="w-10 h-10 flex items-center justify-center font-bold text-primary mr-4 ml-2">
          AD
        </div>
        <div className="flex items-center">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.href}
                className={`px-5 py-2.5 rounded-full text-xs font-label-caps tracking-widest transition-all relative group ${
                  active ? "text-primary" : "text-on-surface-variant hover:text-primary"
                }`}
                href={item.href}
                suppressHydrationWarning
              >
                {item.label}
                <span
                  className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-secondary rounded-full transition-opacity ${
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />
              </a>
            );
          })}
          <a
            className={`ml-4 px-6 py-2.5 bg-primary text-on-primary rounded-full font-label-caps text-[10px] tracking-widest transition-all ${
              contactActive ? "bg-secondary" : "hover:bg-secondary"
            }`}
            href="#contact"
            suppressHydrationWarning
          >
            START PROJECT
          </a>
        </div>
      </div>
    </nav>
  );
}
