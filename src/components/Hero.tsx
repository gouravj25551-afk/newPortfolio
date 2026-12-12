import { useEffect, useState } from "react";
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

const roles = ["Full-stack Developer", "Open Source Contributor", "Indie Hacker"];

/** Types each role, holds it, deletes it, then moves to the next. */
function TypedRole() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = roles[i];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(word.length);
      return;
    }
    const full = !deleting && n === word.length;
    const empty = deleting && n === 0;
    const id = window.setTimeout(
      () => {
        if (full) setDeleting(true);
        else if (empty) {
          setDeleting(false);
          setI((i + 1) % roles.length);
        } else setN(n + (deleting ? -1 : 1));
      },
      full ? 1800 : empty ? 300 : deleting ? 35 : 70,
    );
    return () => window.clearTimeout(id);
  }, [n, deleting, i, word.length]);

  return (
    <p className="h-5 text-[14px] text-muted">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">
        {word.slice(0, n)}
        <span className="ml-px inline-block h-[15px] w-[1.5px] translate-y-[3px] animate-blink bg-fg" />
      </span>
    </p>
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
            <TypedRole />
            <p className="mt-1 flex items-center gap-1.5 text-xs text-faint">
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

      <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-fg">
        I build things for the internet, ship them fast, and keep fixing them
        in public.
      </p>
      <p className="mt-1.5 text-[13px] text-faint">
        Open to full-stack &amp; AI internships.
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
