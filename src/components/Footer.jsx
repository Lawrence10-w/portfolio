import { profile } from "../data/portfolio";
import { FiArrowUp } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-10">
      <div className="container-x px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <a
          href="#home"
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition"
        >
          Back to top
          <span className="p-1.5 rounded-lg bg-surface border border-border">
            <FiArrowUp />
          </span>
        </a>
      </div>
    </footer>
  );
}