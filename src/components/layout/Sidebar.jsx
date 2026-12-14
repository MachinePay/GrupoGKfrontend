import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Globe, LogOut, Moon, Sun, X } from "lucide-react";
import { NAV_GRUPOS } from "./navegacao.js";
import logoGrupoGk from "../../assets/Logo Grupo Gk .png";
import { useAuth } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useTraducao } from "../../context/TraducaoContext.jsx";
import { cn } from "../../lib/utils.js";

// Perfil Caixa so ve estas telas.
const ROTAS_CAIXA = ["/lancamentos", "/calendario", "/bancos", "/configuracoes"];

const itemBase =
  "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40";
const itemInativo =
  "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04]";
const itemAtivo =
  "bg-white dark:bg-white/[0.06] text-slate-900 dark:text-white shadow-[0_1px_2px_rgba(16,18,24,0.06)] ring-1 ring-slate-900/[0.06] dark:ring-white/[0.06]";

function NavItem({ item, onClose, t }) {
  const { pathname } = useLocation();
  const Icon = item.Icon;
  const dentro = item.filhos && (pathname === item.to || pathname.startsWith(`${item.to}/`));
  // Fica aberto enquanto a rota estiver dentro do item; fora dele, segue o clique.
  const [abertoManual, setAberto] = useState(null);
  const aberto = abertoManual ?? dentro;

  if (!item.filhos) {
    return (
      <NavLink
        to={item.to}
        end={item.to === "/"}
        onClick={onClose}
        className={({ isActive }) => cn(itemBase, isActive ? itemAtivo : itemInativo)}
      >
        {({ isActive }) => (
          <>
            <Icon
              size={16}
              strokeWidth={isActive ? 2.2 : 1.9}
              className={cn(isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300")}
            />
            <span className="truncate">{t(item.chave, item.label)}</span>
          </>
        )}
      </NavLink>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        className={cn(itemBase, "w-full", dentro ? "text-slate-900 dark:text-white" : itemInativo)}
      >
        <Icon
          size={16}
          strokeWidth={dentro ? 2.2 : 1.9}
          className={cn(dentro ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300")}
        />
        <span className="truncate flex-1 text-left">{t(item.chave, item.label)}</span>
        <ChevronDown size={14} className={cn("text-slate-400 transition-transform", aberto && "rotate-180")} />
      </button>
      {aberto && (
        <div className="ml-[19px] mt-0.5 mb-1 border-l border-[var(--border-strong)] pl-2 space-y-0.5">
          {item.filhos.map((filho) => (
            <NavLink
              key={filho.to}
              to={filho.to}
              end
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "block rounded-md px-2.5 py-1.5 text-[13px] transition-colors",
                  isActive
                    ? "font-semibold text-blue-700 dark:text-blue-300 bg-blue-500/[0.08]"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04]",
                )
              }
            >
              {t(filho.chave, filho.label)}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

function MenuUsuario({ perfilLabel }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { idioma, setIdioma, IDIOMAS, t } = useTraducao();
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!aberto) return undefined;
    const fechar = (e) => !ref.current?.contains(e.target) && setAberto(false);
    document.addEventListener("mousedown", fechar);
    return () => document.removeEventListener("mousedown", fechar);
  }, [aberto]);

  return (
    <div className="relative" ref={ref}>
      {aberto && (
        <div
          className="absolute bottom-full left-0 right-0 mb-2 rounded-xl p-1.5 shadow-pop z-50"
          style={{ background: "var(--bg-secondary)", border: "1px solid var(--glass-border)" }}
        >
          <p className="px-2.5 pt-1.5 pb-1 text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
            <Globe size={12} /> {t("SIDEBAR_IDIOMA", "Idioma")}
          </p>
          <div className="grid grid-cols-2 gap-1 px-1 pb-1">
            {IDIOMAS.map((lang) => (
              <button
                key={lang.codigo}
                onClick={() => setIdioma(lang.codigo)}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-left transition-colors",
                  lang.codigo === idioma
                    ? "bg-blue-500/10 text-blue-700 dark:text-blue-300 font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.05]",
                )}
              >
                <span>{lang.bandeira}</span>
                <span className="truncate">{lang.nome}</span>
              </button>
            ))}
          </div>
          <div className="my-1 h-px bg-[var(--border-color)]" />
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={14} /> {t("BTN_SAIR", "Sair")}
          </button>
        </div>
      )}

      <div className="flex items-center gap-1">
        <button
          onClick={() => setAberto((v) => !v)}
          className="flex-1 min-w-0 flex items-center gap-2.5 rounded-lg p-1.5 text-left hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.04] transition-colors"
        >
          <span className="w-8 h-8 shrink-0 rounded-lg bg-blue-600 flex items-center justify-center text-xs font-semibold text-[#fff]">
            {user?.nome?.[0]?.toUpperCase() ?? "U"}
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-semibold text-slate-900 dark:text-white truncate leading-tight">
              {user?.nome ?? "Usuário"}
            </span>
            <span className="block text-[11px] text-slate-500 truncate">{perfilLabel}</span>
          </span>
        </button>
        <button
          onClick={toggleTheme}
          title={theme === "dark" ? "Usar tema claro" : "Usar tema escuro"}
          aria-label="Alternar tema"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.04] dark:hover:bg-white/[0.06] transition-colors"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </div>
  );
}

export default function Sidebar({ open = false, onClose = () => {} }) {
  const { user, isAdmin } = useAuth();
  const { t } = useTraducao();
  const isCaixa = user?.perfil === "CAIXA";

  const grupos = NAV_GRUPOS.map((grupo) => ({
    ...grupo,
    itens: isCaixa ? grupo.itens.filter((item) => ROTAS_CAIXA.includes(item.to)) : grupo.itens,
  })).filter((grupo) => grupo.itens.length);

  const perfilLabel = isAdmin
    ? t("PERFIL_ADMIN", "Administrador")
    : isCaixa
      ? t("PERFIL_CAIXA", "Caixa")
      : t("SIDEBAR_FINANCEIRO", "Financeiro");

  return (
    <>
      {/* Fundo escuro do menu no celular */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden",
          open ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col w-72 max-w-[85vw] lg:w-60 border-r border-[var(--border-color)]",
          "transition-transform duration-200 ease-out lg:translate-x-0",
          open ? "translate-x-0 shadow-pop" : "-translate-x-full",
        )}
        style={{
          backgroundColor: "var(--sidebar-bg)",
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {/* Marca */}
        <div className="flex items-center gap-2.5 px-4 h-14 shrink-0">
          <div className="w-8 h-8 rounded-lg overflow-hidden ring-1 ring-slate-900/10 dark:ring-white/10 bg-white dark:bg-slate-900">
            <img src={logoGrupoGk} alt="Logo Grupo GK" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">Grupo GK</p>
            <p className="text-[11px] text-slate-500 leading-tight">{t("SIDEBAR_FINANCEIRO", "Financeiro")}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar menu"
            className="ml-auto p-2 -mr-2 rounded-lg text-slate-500 hover:bg-slate-900/[0.04] dark:hover:bg-white/5 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navegacao */}
        <nav className="flex-1 overflow-y-auto px-2.5 pb-4 pt-1 space-y-5">
          {grupos.map((grupo) => (
            <div key={grupo.chave}>
              <p className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-slate-400 dark:text-slate-500">
                {t(grupo.chave, grupo.titulo)}
              </p>
              <div className="space-y-0.5">
                {grupo.itens.map((item) => (
                  <NavItem key={item.to} item={item} onClose={onClose} t={t} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Usuario, tema, idioma e sair */}
        <div className="px-2.5 py-2.5 border-t border-[var(--border-color)]">
          <MenuUsuario perfilLabel={perfilLabel} />
        </div>
      </aside>
    </>
  );
}
