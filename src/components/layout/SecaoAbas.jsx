import { NavLink, Outlet } from "react-router-dom";
import { cn } from "../../lib/utils.js";

/**
 * Abas de uma secao com subpaginas (ex.: SelfMachine > Contratos | Cobranca).
 * @param {{ abas: Array<{ to: string, label: string, Icon?: any }> }} props
 */
export default function SecaoAbas({ abas }) {
  return (
    <div className="space-y-5">
      <div
        role="tablist"
        className="inline-flex items-center gap-0.5 rounded-xl p-1 border border-[var(--border-color)]"
        style={{ background: "var(--bg-tertiary)" }}
      >
        {abas.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            role="tab"
            className={({ isActive }) =>
              cn(
                "inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all",
                isActive
                  ? "bg-[var(--glass-bg)] text-slate-900 dark:text-white shadow-[0_1px_2px_rgba(16,18,24,0.08)] ring-1 ring-slate-900/[0.05] dark:ring-white/[0.06]"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white",
              )
            }
          >
            {Icon && <Icon size={14} />}
            {label}
          </NavLink>
        ))}
      </div>
      <Outlet />
    </div>
  );
}
