import { FileText, Mail, MapPin, Moon, Sun } from "lucide-react";
import { emailAddress, profile, socials } from "../data/site";
import { useTheme } from "../hooks/useTheme";
import { socialIcons } from "./ui/Icons";
import { openPalette } from "../lib/palette";

function Kbd({ children }: { children: string }) {
  return (
    <kbd className="grid h-5 min-w-5 place-items-center rounded border border-line bg-subtle px-1 font-mono text-[10px] text-muted">
      {children}
    </kbd>
  );
}

export function Hero() {
  const { theme, toggle } = useTheme();
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <section id="hero" aria-label="Introduction" className="px-5 pb-8 sm:px-8">
      <div className="-mt-10 flex items-end justify-between gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
          <div className="relative z-10 size-20 shrink-0 rounded-2xl border-4 border-surface bg-subtle shadow-sm sm:size-24">
            <img
              src="/avatar.jpg"
              alt={profile.name}
              width={96}
              height={96}
              className="size-full rounded-xl object-cover"
            />
            <span className="absolute -right-1 -bottom-1 size-4 rounded-full border-[3px] border-surface bg-live" />
          </div>
          <div className="relative pb-1">
            <h1 className="text-2xl font-semibold sm:text-[1.7rem]">
              {profile.name}
            </h1>
            <p className="flex items-center gap-1.5 text-xs text-faint">
              {profile.age} <span aria-hidden="true">·</span>{" "}
              <MapPin size={11} aria-hidden="true" /> {profile.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 pb-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-1 transition-colors hover:bg-subtle sm:flex"
          >
            <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>
            <Kbd>K</Kbd>
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-subtle hover:text-fg"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>

      <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted">
        I build <span className="text-fg">full-stack products</span> and the{" "}
        <span className="text-fg">AI tools</span> around them. Open to
        internships.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {emailAddress && (
          <a href={`mailto:${emailAddress}`} className="btn-solid">
            <Mail size={14} /> Email
          </a>
        )}
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-ghost"
          >
            <FileText size={14} /> Resume
          </a>
        )}
        <span
          className="mx-1 hidden h-4 w-px bg-line sm:block"
          aria-hidden="true"
        />
        <div className="flex">
          {socials
            .filter((s) => s.href)
            .map((s) => {
              const Icon = socialIcons[s.id];
              return (
                <a
                  key={s.id}
                  href={s.href!}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-subtle hover:text-fg"
                >
                  <Icon width={14} height={14} />
                </a>
              );
            })}
        </div>
      </div>
    </section>
  );
}
