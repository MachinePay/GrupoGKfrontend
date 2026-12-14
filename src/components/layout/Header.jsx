import { ChevronDown, Menu, Moon, Sun, Wallet } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useConsolidado, useContasSaldo } from "../../hooks/useFinanceiro.js";
import { formatCurrency } from "../../lib/utils.js";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useTraducao } from "../../context/TraducaoContext.jsx";
import { NAV_GRUPOS } from "./navegacao.js";

/**
 * Grupo e pagina atuais, a partir do menu (para o titulo do topo).
 * @param {string} pathname
 */
function localizar(pathname) {
  let melhor = null;
  for (const grupo of NAV_GRUPOS) {
    for (const item of grupo.itens) {
      const candidatos = [
        { ...item, pai: null },
        ...(item.filhos || []).map((f) => ({ ...f, pai: item })),
      ];
      for (const c of candidatos) {
        const casa = c.to === "/" ? pathname === "/" : pathname === c.to || pathname.startsWith(`${c.to}/`);
        if (casa && (!melhor || c.to.length > melhor.item.to.length)) {
          melhor = { grupo, item: c };
        }
      }
    }
  }
  return melhor;
}

export default function Header({ onContaFilterChange, contaFiltro, onMenuClick }) {
  const { t } = useTraducao();
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const { data: consolidado, isLoading } = useConsolidado();
  const { data: contas = [] } = useContasSaldo();
  const local = localizar(pathname);

  const contaSelecionada = contaFiltro
    ? contas.find((conta) => String(conta.id) === String(contaFiltro))
    : null;

  const saldoConsolidadoExibido = contaSelecionada
    ? Number(contaSelecionada.saldoAtual || 0)
    : Number(consolidado?.saldoLiquido || 0);

  const saldoLabel = contaSelecionada
    ? `${t("HEADER_SALDO_BANCO", "Saldo")} ${contaSelecionada.banco}`
    : t("HEADER_SALDO_CONSOLIDADO", "Saldo Consolidado");

  return (
    <header
      className="sticky top-0 z-30 border-b border-[var(--border-color)] backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg-primary) 82%, transparent)",
        paddingTop: "env(safe-area-inset-top)",
      }}
    >
      <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 lg:px-6 h-14">
        <button
          onClick={onMenuClick}
          aria-label="Abrir menu"
          className="lg:hidden -ml-1 p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.05] dark:hover:bg-white/5"
        >
          <Menu size={20} />
        </button>

        {/* Onde estou */}
        <nav aria-label="Caminho" className="min-w-0 flex items-center gap-1.5 text-sm">
          {local && (
            <>
              <span className="hidden sm:inline text-slate-400 dark:text-slate-500 truncate">
                {t(local.grupo.chave, local.grupo.titulo)}
              </span>
              <span className="hidden sm:inline text-slate-300 dark:text-slate-600">/</span>
              {local.item.pai && (
                <>
                  <span className="text-slate-500 truncate">{t(local.item.pai.chave, local.item.pai.label)}</span>
                  <span className="text-slate-300 dark:text-slate-600">/</span>
                </>
              )}
              <span className="font-semibold text-slate-900 dark:text-white truncate">
                {t(local.item.chave, local.item.label)}
              </span>
            </>
          )}
        </nav>

        <div className="flex-1" />

        {/* Saldo */}
        <div
          className="hidden md:flex items-center gap-2.5 rounded-lg pl-2 pr-3 py-1.5 border border-[var(--border-color)]"
          style={{ background: "var(--glass-bg)" }}
          title={saldoLabel}
        >
          <span className="p-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Wallet size={14} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] uppercase tracking-wide text-slate-500">{saldoLabel}</span>
            {isLoading ? (
              <span className="mt-0.5 h-4 w-24 rounded bg-slate-200 dark:bg-white/10 animate-pulse" />
            ) : (
              <span className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                {formatCurrency(saldoConsolidadoExibido)}
              </span>
            )}
          </span>
        </div>

        {/* Filtro por conta bancaria */}
        <div className="relative w-36 sm:w-52">
          <select
            value={contaFiltro}
            onChange={(e) => onContaFilterChange(e.target.value)}
            aria-label="Filtrar por banco"
            className="appearance-none input-base pr-8 py-1.5 text-[13px]"
          >
            <option value="">{t("HEADER_TODOS_BANCOS", "Todos os Bancos")}</option>
            {contas.map((conta) => (
              <option key={conta.id} value={conta.id}>
                {`${conta.banco} - ${conta.nome}`}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
        </div>

        <button
          onClick={toggleTheme}
          title={theme === "dark" ? "Usar tema claro" : "Usar tema escuro"}
          aria-label="Alternar tema"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors"
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>

      {/* Saldo no celular */}
      <div className="md:hidden flex items-center justify-between px-3 sm:px-4 pb-2 -mt-1 text-xs">
        <span className="text-slate-500">{saldoLabel}</span>
        <span className="font-semibold text-slate-900 dark:text-white tabular-nums">
          {isLoading ? "…" : formatCurrency(saldoConsolidadoExibido)}
        </span>
      </div>
    </header>
  );
}
