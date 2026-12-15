import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 px-5 py-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
      <p>
        © {profile.name} · {profile.title}
      </p>
    </footer>
  );
}
