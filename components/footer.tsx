import { profile } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border-subtle py-8">
      <div className="frame flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <span className="font-serif text-[15px] font-medium text-fg">
          {profile.name}<span className="text-accent">.</span>
        </span>
        <span className="mono-meta">
          © {year} · End of dossier
        </span>
      </div>
    </footer>
  );
}
