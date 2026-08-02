import { SITE_CONFIG, SOCIAL_LINKS } from "@/constants/site";

export function Footer() {
  return (
    <footer className="py-24 bg-primary border-t border-white/5">
      <div className="max-w-container-max mx-auto px-margin-page">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="font-headline-lg text-4xl font-bold tracking-tighter text-white">
            AD.
          </div>
          <div className="flex gap-12">
            <a
              className="font-label-caps text-[9px] tracking-[0.4em] text-white/40 hover:text-white transition-colors"
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              suppressHydrationWarning
            >
              LINKEDIN
            </a>
            <a
              className="font-label-caps text-[9px] tracking-[0.4em] text-white/40 hover:text-white transition-colors"
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              suppressHydrationWarning
            >
              GITHUB
            </a>
            <a
              className="font-label-caps text-[9px] tracking-[0.4em] text-white/40 hover:text-white transition-colors"
              href={`mailto:${SITE_CONFIG.email}`}
              suppressHydrationWarning
            >
              EMAIL
            </a>
          </div>
          <p className="font-body-md text-white/20 text-[10px] tracking-widest font-label-caps">
            {SITE_CONFIG.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
