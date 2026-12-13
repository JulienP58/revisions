import React, { useEffect, useMemo, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import {
  RISCV_CONTROL_STRUCTURES,
  RISCV_DIRECTIVES,
  RISCV_ECALLS,
  RISCV_FORMATS,
  RISCV_INSTRUCTION_GROUPS,
  RISCV_REGISTERS,
} from '../data/riscvFormulaire';

type FormulaTab = 'instructions' | 'registres' | 'ecall' | 'page2';

interface RiscvFormulaDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const RiscvFormulaDrawer: React.FC<RiscvFormulaDrawerProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<FormulaTab>('instructions');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!q) return RISCV_INSTRUCTION_GROUPS;
    return RISCV_INSTRUCTION_GROUPS.map((g) => ({
      ...g,
      rows: g.rows.filter(
        (r) =>
          r.syntax.toLowerCase().includes(q) ||
          r.effect.toLowerCase().includes(q) ||
          r.code.toLowerCase().includes(q) ||
          r.format.toLowerCase().includes(q)
      ),
    })).filter((g) => g.rows.length > 0);
  }, [q]);

  const filteredRegs = useMemo(() => {
    if (!q) return RISCV_REGISTERS;
    return RISCV_REGISTERS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        String(r.num) === q ||
        `x${r.num}` === q ||
        r.usage.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredEcalls = useMemo(() => {
    if (!q) return RISCV_ECALLS;
    return RISCV_ECALLS.filter(
      (e) =>
        e.service.toLowerCase().includes(q) ||
        String(e.a7) === q ||
        e.input.toLowerCase().includes(q) ||
        e.output.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredDirectives = useMemo(() => {
    if (!q) return RISCV_DIRECTIVES;
    return RISCV_DIRECTIVES.filter(
      (d) => d.directive.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)
    );
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 flex h-full w-full max-w-3xl flex-col bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-slate-50/90 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                Formulaire Officiel RISC-V (RARS / RV32)
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                v. 1.12 (2025-12-19) · F. Goualard, Nantes Université · Appuie sur Échap pour fermer
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            aria-label="Fermer le formulaire"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search + Tabs */}
        <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-3 space-y-3 bg-white dark:bg-slate-950">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher partout (ex : jalr, srai, bge, PrintInt, .asciz, sp, x10…)"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-9 pr-8 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {!q && (
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'instructions' as FormulaTab, label: 'Instructions (P.1)' },
                { id: 'registres' as FormulaTab, label: 'Registres & Prog (P.1)' },
                { id: 'ecall' as FormulaTab, label: 'ecall & Directives (P.1)' },
                { id: 'page2' as FormulaTab, label: 'Pile, Structures & Formats (P.2)' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-rose-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 text-xs sm:text-sm">
          {/* INSTRUCTIONS (shown in 'instructions' tab OR when searching) */}
          {(tab === 'instructions' || q) && (
            <div className="space-y-5">
              {!q && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3.5 py-2.5 text-[11px] font-mono text-slate-600 dark:text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
                  <span><strong>rs1, rs2, rd</strong> : Registres</span>
                  <span><strong>IMM</strong> : Immédiat</span>
                  <span><strong>LBL</strong> : Étiquette</span>
                  <span><strong>B/I/J/R/S/U</strong> : Format natif</span>
                  <span><strong>P</strong> : Pseudo-instruction</span>
                  <span><strong>33/0/00</strong> : Op/funct3/funct7 (hexa)</span>
                </div>
              )}

              {filteredGroups.map((group) => (
                <section key={group.id} className="space-y-2">
                  <h3 className={`inline-flex rounded-lg border px-2.5 py-1 text-xs font-bold ${group.color}`}>
                    {group.title}
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500">
                        <tr>
                          <th className="px-3 py-2 font-bold">Instruction</th>
                          <th className="px-2 py-2 font-bold">Hexa</th>
                          <th className="px-2 py-2 font-bold">Fmt</th>
                          <th className="px-3 py-2 font-bold">Effet</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                        {group.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50/80 dark:hover:bg-slate-900/60">
                            <td className="px-3 py-1.5 font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">
                              {row.syntax}
                            </td>
                            <td className="px-2 py-1.5 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                              {row.code || '—'}
                            </td>
                            <td className="px-2 py-1.5 font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                              {row.format}
                            </td>
                            <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">
                              {row.effect}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* REGISTRES & PROGRAMME */}
          {(tab === 'registres' || (q && filteredRegs.length > 0)) && (
            <div className="space-y-5">
              <section className="space-y-2">
                <h3 className="inline-flex rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-bold text-rose-700 dark:text-rose-300">
                  Les 32 Registres (x0 – x31)
                </h3>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {filteredRegs.map((r) => (
                    <div
                      key={r.num}
                      className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 px-3 py-1.5 text-xs"
                    >
                      <div className="flex items-center gap-2 font-mono">
                        <span className="w-6 text-slate-400 text-[11px]">x{r.num}</span>
                        <span className="font-bold text-sky-700 dark:text-sky-400">{r.name}</span>
                      </div>
                      <span className="text-[11px] text-slate-600 dark:text-slate-300 text-right">
                        {r.usage}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {!q && (
                <section className="space-y-2">
                  <h3 className="inline-flex rounded-lg border border-pink-500/30 bg-pink-500/10 px-2.5 py-1 text-xs font-bold text-pink-700 dark:text-pink-300">
                    Structure d’un programme complet (RARS)
                  </h3>
                  <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-300 leading-relaxed">{`# Déclaration des données
.data
s:  .asciz "Hello\\n"

# Code
.text
.global __start
__start:
    jal main
    li a7, 10       # Exit
    ecall

main:
    la a0, s
    li a7, 4        # PrintString
    ecall
    mv a0, zero
    jr ra`}</pre>
                </section>
              )}
            </div>
          )}

          {/* ECALL & DIRECTIVES */}
          {(tab === 'ecall' || (q && (filteredEcalls.length > 0 || filteredDirectives.length > 0))) && (
            <div className="space-y-5">
              {filteredEcalls.length > 0 && (
                <section className="space-y-2">
                  <h3 className="inline-flex rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-bold text-sky-700 dark:text-sky-300">
                    Appels système (ecall — numéro dans a7)
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500">
                        <tr>
                          <th className="px-3 py-2">Service</th>
                          <th className="px-2 py-2">a7</th>
                          <th className="px-3 py-2">Entrée</th>
                          <th className="px-3 py-2">Sortie</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredEcalls.map((e) => (
                          <tr key={e.a7}>
                            <td className="px-3 py-1.5 font-mono font-bold text-sky-700 dark:text-sky-400">
                              {e.service}
                            </td>
                            <td className="px-2 py-1.5 font-mono font-extrabold text-slate-900 dark:text-white">
                              {e.a7}
                            </td>
                            <td className="px-3 py-1.5 text-slate-600 dark:text-slate-300">{e.input}</td>
                            <td className="px-3 py-1.5 font-mono text-emerald-700 dark:text-emerald-400">{e.output}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {filteredDirectives.length > 0 && (
                <section className="space-y-2">
                  <h3 className="inline-flex rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Directives d’assemblage
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredDirectives.map((d) => (
                          <tr key={d.directive}>
                            <td className="px-3 py-2 font-mono font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                              {d.directive}
                            </td>
                            <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{d.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          )}

          {/* PAGE 2: PILE, MACROS, STRUCTURES DE CONTROLE, FORMATS */}
          {tab === 'page2' && !q && (
            <div className="space-y-6">
              {/* Stack Frame & Macros */}
              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Pile d’appels (avec sp % 16 == 0)
                  </h3>
                  <div className="space-y-1 font-mono text-xs text-center">
                    {[
                      { lbl: '… / a9 / a8 (Arguments courants)', cls: 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700' },
                      { lbl: 'Arguments sauvés (a0–a7)', cls: 'bg-amber-500/15 border-amber-500/40' },
                      { lbl: 'ra (Adresse de retour)', cls: 'bg-rose-500/15 border-rose-500/40 font-bold' },
                      { lbl: 'Autres registres sauvés (s0–s11)', cls: 'bg-pink-500/12 border-pink-500/30' },
                      { lbl: 'Variables locales', cls: 'bg-indigo-500/15 border-indigo-500/40' },
                      { lbl: 'Arguments fonctions appelées (a8, a9…) ← sp', cls: 'bg-emerald-500/15 border-emerald-500/40 font-bold' },
                    ].map((s) => (
                      <div key={s.lbl} className={`rounded-lg border px-2.5 py-2 ${s.cls}`}>
                        {s.lbl}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl border border-pink-500/30 bg-pink-50/40 dark:bg-pink-950/20 p-4 space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-pink-700 dark:text-pink-300">
                    Macros (RARS)
                  </h3>
                  <pre className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-pink-300 leading-relaxed">{`.macro nom_macro
    code
    code
.end_macro

.macro nom_macro(%a, %b)
    code utilisant %a
    code utilisant %b
.end_macro`}</pre>
                </section>
              </div>

              {/* Control Structures */}
              <section className="space-y-3">
                <h3 className="inline-flex rounded-lg border border-purple-500/30 bg-purple-500/10 px-2.5 py-1 text-xs font-bold text-purple-700 dark:text-purple-300">
                  Traduction des structures de contrôle (Page 2 officielle)
                </h3>
                <div className="grid gap-3">
                  {RISCV_CONTROL_STRUCTURES.map((st) => (
                    <div
                      key={st.title}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 p-3.5 space-y-2"
                    >
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{st.title}</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <pre className="overflow-x-auto rounded-xl bg-slate-950 p-2.5 font-mono text-[11px] text-sky-300">
                          {st.cpp}
                        </pre>
                        <pre className="overflow-x-auto rounded-xl bg-slate-950 p-2.5 font-mono text-[11px] text-emerald-300">
                          {st.asm}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Instruction Formats R / I / S / B / U / J */}
              <section className="space-y-3">
                <h3 className="inline-flex rounded-lg border border-slate-500/30 bg-slate-500/10 px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                  Formats d’instructions 32 bits (R, I, S, B, U, J)
                </h3>
                <div className="space-y-2.5">
                  {RISCV_FORMATS.map((fmt) => (
                    <div key={fmt.type} className="flex items-center gap-2">
                      <span className="w-6 shrink-0 font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                        {fmt.type}
                      </span>
                      <div className="flex flex-1 overflow-x-auto rounded-lg border border-slate-300 dark:border-slate-700 divide-x divide-slate-300 dark:divide-slate-700 bg-white dark:bg-slate-900 text-center font-mono">
                        {fmt.fields.map((f, idx) => (
                          <div
                            key={idx}
                            style={{ flexGrow: f.span }}
                            className="px-1.5 py-1.5 min-w-[34px]"
                          >
                            <p className="text-[9px] text-slate-400 leading-none">{f.bits}</p>
                            <p className="mt-1 text-[11px] font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                              {f.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* Empty search state */}
          {q &&
            filteredGroups.length === 0 &&
            filteredRegs.length === 0 &&
            filteredEcalls.length === 0 &&
            filteredDirectives.length === 0 && (
              <p className="py-10 text-center text-sm text-slate-400">
                Aucun résultat pour « {query} » dans le formulaire RISC-V.
              </p>
            )}
        </div>
      </div>
    </div>
  );
};
