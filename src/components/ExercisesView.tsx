import React, { useState } from 'react';
import { BookOpen, Calculator, CheckCircle2, ChevronDown, ChevronRight, Eye, FileText, RotateCcw } from 'lucide-react';
import { ModuleId } from '../types';
import { MODULE_COLORS, MODULE_MAP } from '../data/modules';
import { MathFormula } from './MathText';

interface ExercisesViewProps {
  onOpenModuleFiche: (id: ModuleId) => void;
  onOpenRiscvFormula: () => void;
  onToggleCalc: () => void;
}

interface WorkedStep {
  title: string;
  body: React.ReactNode;
}

interface WorkedExercise {
  id: string;
  moduleId: ModuleId;
  ref: string;
  title: string;
  prompt: React.ReactNode;
  steps: WorkedStep[];
}

const EXERCISES: WorkedExercise[] = [
  {
    id: 'ex-1-3',
    moduleId: 'm1',
    ref: 'TD 1 · Ex 1.3',
    title: 'Comparaison de performances : Machine A vs Machine B',
    prompt: (
      <p>
        Pour un même programme (même nombre d’instructions <MathFormula tex="N" />), la machine{' '}
        <strong>A</strong> a un temps de cycle de <MathFormula tex="10\text{ ns}" /> et un{' '}
        <MathFormula tex="\text{CPI} = 2" />. La machine <strong>B</strong> a un temps de cycle de{' '}
        <MathFormula tex="20\text{ ns}" /> et un <MathFormula tex="\text{CPI} = 1{,}2" />.{' '}
        <strong>Laquelle est la plus rapide et de combien ?</strong>
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Temps d’exécution de la machine A',
        body: (
          <MathFormula block tex="T_A = N \times \text{CPI}_A \times T_{\text{horloge}, A} = N \times 2 \times 10\text{ ns} = 20\,N\text{ ns}" />
        ),
      },
      {
        title: 'Étape 2 — Temps d’exécution de la machine B',
        body: (
          <MathFormula block tex="T_B = N \times \text{CPI}_B \times T_{\text{horloge}, B} = N \times 1{,}2 \times 20\text{ ns} = 24\,N\text{ ns}" />
        ),
      },
      {
        title: 'Étape 3 — Rapport d’accélération et conclusion',
        body: (
          <div className="space-y-2">
            <MathFormula block tex="\text{Accélération}(A/B) = \frac{T_B}{T_A} = \frac{24\,N}{20\,N} = 1{,}2" />
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">
              Conclusion : La machine A est 1,2 fois plus rapide (soit 20 % plus rapide) que la machine B.
            </p>
          </div>
        ),
      },
    ],
  },
  {
    id: 'ex-4-2',
    moduleId: 'm4',
    ref: 'TD 4 · Ex 4.2',
    title: 'Compteur Cyclique (Johnson) avec Bascules D et T',
    prompt: (
      <p>
        Réaliser un circuit cyclique sans entrée dont les 3 sorties <MathFormula tex="(x, y, z)" />{' '}
        prennent successivement les valeurs :{' '}
        <code className="font-mono font-bold">
          000 → 100 → 110 → 111 → 011 → 001 → 000
        </code>
        , avec des bascules <strong>D</strong> puis des bascules <strong>T</strong>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Table de transitions et excitations D / T',
        body: (
          <div className="space-y-2">
            <p className="text-xs text-slate-500">
              Les états <code className="font-mono">010</code> et <code className="font-mono">101</code> ne sont jamais atteints (ils donnent des <code className="font-mono">X</code> dans Karnaugh).
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-center font-mono text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="p-2">Actuel (x y z)</th>
                    <th className="p-2">Suivant (x' y' z')</th>
                    <th className="p-2">D_x D_y D_z</th>
                    <th className="p-2">T_x T_y T_z (q ⊕ q')</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {[
                    ['000', '100', '100', '100'],
                    ['100', '110', '110', '010'],
                    ['110', '111', '111', '001'],
                    ['111', '011', '011', '100'],
                    ['011', '001', '001', '010'],
                    ['001', '000', '000', '001'],
                  ].map(([a, b, c, d]) => (
                    <tr key={a}>
                      <td className="p-2">{a}</td>
                      <td className="p-2 font-bold text-indigo-600 dark:text-indigo-400">{b}</td>
                      <td className="p-2">{c}</td>
                      <td className="p-2">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        title: 'Étape 2 — Équations avec 3 bascules D (Compteur de Johnson)',
        body: (
          <div className="space-y-2">
            <MathFormula block tex="D_x = \overline{z} \qquad ; \qquad D_y = x \qquad ; \qquad D_z = y" />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              En observant directement les colonnes : <MathFormula tex="y'" /> recopie <MathFormula tex="x" />, <MathFormula tex="z'" /> recopie <MathFormula tex="y" />, et <MathFormula tex="x'" /> est l’inverse de <MathFormula tex="z" />. Seulement <strong>3 bascules D et 1 seule porte NOT</strong> !
            </p>
          </div>
        ),
      },
      {
        title: 'Étape 3 — Équations avec 3 bascules T (T = q ⊕ q\')',
        body: (
          <MathFormula block tex="T_x = x \oplus \overline{z} = \overline{x \oplus z} \qquad ; \qquad T_y = y \oplus x \qquad ; \qquad T_z = z \oplus y" />
        ),
      },
    ],
  },
  {
    id: 'ex-5-all',
    moduleId: 'm6',
    ref: 'TD 5 · Ex 5.1, 5.6 & 5.9',
    title: 'Traductions C++ → RISC-V (Arithmétique, impair & multrusse)',
    prompt: (
      <p>
        Traduire en RISC-V sans <code className="font-mono">mul</code>/<code className="font-mono">div</code> :
        (A) <code className="font-mono">a0 = t0-(t1+t2)</code>, <code className="font-mono">3*t0</code>,{' '}
        <code className="font-mono">(t0+t1)/8 + t2%2</code> ; (B) <code className="font-mono">int impair(int x)</code> ;
        (C) <code className="font-mono">int multrusse(int a, int b)</code>.
      </p>
    ),
    steps: [
      {
        title: 'Partie A — Expressions arithmétiques (Ex 5.1)',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-slate-100 leading-relaxed">{`# a0 = t0 - (t1 + t2)
add t3, t1, t2
sub a0, t0, t3

# a0 = 3 * t0 (sans mul)
slli t1, t0, 1      # t1 = 2 * t0
add  a0, t1, t0     # a0 = 3 * t0

# a0 = (t0 + t1) / 8 + t2 % 2
add  t3, t0, t1
srai t3, t3, 3      # / 8 (arithmétique signé)
andi t4, t2, 1      # % 2 (bit de poids faible)
add  a0, t3, t4`}</pre>
        ),
      },
      {
        title: 'Partie B — Fonction feuille int impair(int x) (Ex 5.6)',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-slate-100 leading-relaxed">{`impair:
    andi a0, a0, 1  # 0 si pair, 1 si impair
    ret             # Fonction feuille : pas besoin de sauvegarder ra`}</pre>
        ),
      },
      {
        title: 'Partie C — Multiplication Russe multrusse(a, b) (Ex 5.9)',
        body: (
          <pre className="overflow-x-auto rounded-xl bg-slate-950 p-3.5 font-mono text-xs text-slate-100 leading-relaxed">{`multrusse:              # a dans a0, b dans a1
    li t0, 0            # int p = 0;
debut_while:
    blez a1, fin_while  # while (b > 0) -> si b <= 0, sortie
    andi t1, a1, 1      # t1 = b % 2
    beqz t1, fin_if     # if (b % 2 == 1) -> si 0, saute
    add t0, t0, a0      # p += a;
fin_if:
    slli a0, a0, 1      # a = 2 * a;
    srai a1, a1, 1      # b = b / 2;
    j debut_while
fin_while:
    mv a0, t0           # return p;
    ret`}</pre>
        ),
      },
    ],
  },
  {
    id: 'ex-7-2',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.2',
    title: 'Détection d’Aléas de Données (RAW) dans le Pipeline',
    prompt: (
      <div className="space-y-2">
        <p>Trouver tous les aléas RAW et le nombre de suspensions (sans puis avec forwarding) pour :</p>
        <pre className="rounded-xl bg-slate-950 p-3 font-mono text-xs text-slate-100">{`I1: sub x2, x1, x3
I2: and x4, x2, x5
I3: or  x8, x2, x6
I4: add x9, x4, x2
I5: slt x1, x6, x7`}</pre>
      </div>
    ),
    steps: [
      {
        title: 'Étape 1 — Recenser les dépendances RAW (Read After Write)',
        body: (
          <ul className="space-y-1 text-xs sm:text-sm">
            <li>• <strong>I1 écrit <code className="font-mono">x2</code> → I2 lit <code className="font-mono">x2</code></strong> (distance 1) ⇒ <strong>Aléa RAW</strong>.</li>
            <li>• <strong>I1 écrit <code className="font-mono">x2</code> → I3 lit <code className="font-mono">x2</code></strong> (distance 2) ⇒ <strong>Aléa RAW</strong>.</li>
            <li>• <strong>I2 écrit <code className="font-mono">x4</code> → I4 lit <code className="font-mono">x4</code></strong> (distance 2) ⇒ <strong>Aléa RAW</strong>.</li>
            <li className="text-slate-500">
              <em>Note : I4 lit aussi x2 écrit par I1, mais à distance 3 : I1 écrit en WB au cycle 5 (1re demi-période) et I4 lit en ID au cycle 5 (2e demi-période) ⇒ pas d’aléa.</em>
            </li>
          </ul>
        ),
      },
      {
        title: 'Étape 2 — Suspensions SANS forwarding',
        body: (
          <p>
            Il faut <strong>2 <code className="font-mono">nop</code></strong> entre I1 et I2 (ce qui résout aussi automatiquement I1→I3 !), puis <strong>1 <code className="font-mono">nop</code></strong> entre I3 et I4 pour résoudre I2→I4 (distance 2 → portée à 3). Total : <strong>3 <code className="font-mono">nop</code></strong>.
          </p>
        ),
      },
      {
        title: 'Étape 3 — Suspensions AVEC forwarding',
        body: (
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            0 suspension ! Toutes les instructions sont de type ALU (aucun <code className="font-mono">lw</code>) : les résultats sont court-circuités directement depuis EX/MEM ou MEM/WB vers l’entrée de l’ALU.
          </p>
        ),
      },
    ],
  },
  {
    id: 'ex-7-5',
    moduleId: 'm7',
    ref: 'TD 7 · Ex 7.5',
    title: 'Trace complète d’un Cache Direct-Mapped (8 blocs × 1 mot)',
    prompt: (
      <p>
        Cache à correspondance directe de <strong>8 blocs de 1 mot</strong>, initialement vide.
        Déterminer Index, Tag, Hit/Miss et taux de succès pour la séquence :{' '}
        <code className="font-mono font-bold">22, 26, 22, 26, 16, 4, 16, 18</code>.
      </p>
    ),
    steps: [
      {
        title: 'Étape 1 — Rappel des formules pour K = 1 mot et N = 8 blocs',
        body: (
          <MathFormula block tex="\text{Index} = \text{Adresse} \bmod 8 \qquad ; \qquad \text{Tag} = \lfloor \text{Adresse} / 8 \rfloor" />
        ),
      },
      {
        title: 'Étape 2 — Tableau complet des 8 accès',
        body: (
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="p-2">Adresse</th>
                  <th className="p-2">Index (mod 8)</th>
                  <th className="p-2">Tag (÷ 8)</th>
                  <th className="p-2">Résultat</th>
                  <th className="p-2">Action dans le cache</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {[
                  ['22', '6', '2', 'MISS', 'Ligne 6 ← Tag 2 (mot 22)'],
                  ['26', '2', '3', 'MISS', 'Ligne 2 ← Tag 3 (mot 26)'],
                  ['22', '6', '2', 'HIT', 'Déjà présent en ligne 6 !'],
                  ['26', '2', '3', 'HIT', 'Déjà présent en ligne 2 !'],
                  ['16', '0', '2', 'MISS', 'Ligne 0 ← Tag 2 (mot 16)'],
                  ['4', '4', '0', 'MISS', 'Ligne 4 ← Tag 0 (mot 4)'],
                  ['16', '0', '2', 'HIT', 'Déjà présent en ligne 0 !'],
                  ['18', '2', '2', 'CONFLIT', 'Ligne 2 : Tag 2 écrase Tag 3 (mot 26 évincé)'],
                ].map(([a, idx, tag, res, act], i) => (
                  <tr key={i}>
                    <td className="p-2 font-bold">{a}</td>
                    <td className="p-2">{idx}</td>
                    <td className="p-2">{tag}</td>
                    <td className="p-2">
                      <span
                        className={`rounded px-1.5 py-0.5 font-bold ${
                          res === 'HIT'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : res === 'CONFLIT'
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {res}
                      </span>
                    </td>
                    <td className="p-2 font-sans">{act}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ),
      },
      {
        title: 'Étape 3 — Bilan final',
        body: (
          <p className="font-semibold text-emerald-700 dark:text-emerald-400">
            3 Succès (Hits) et 5 Défauts (Misses) → Taux de succès = 3 / 8 = 37,5 %.
          </p>
        ),
      },
    ],
  },
];

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  onOpenModuleFiche,
  onOpenRiscvFormula,
  onToggleCalc,
}) => {
  const [revealedCount, setRevealedCount] = useState<Record<string, number>>({});

  const revealNext = (id: string, max: number) => {
    setRevealedCount((prev) => ({ ...prev, [id]: Math.min(max, (prev[id] || 0) + 1) }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Exercices Corrigés Pas à Pas (Annales & TD)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Cherche chaque étape sur feuille avant de la débloquer pour ancrer la méthodologie d’examen.
        </p>
      </div>

      <div className="space-y-5">
        {EXERCISES.map((ex) => {
          const count = revealedCount[ex.id] || 0;
          const colors = MODULE_COLORS[ex.moduleId];
          return (
            <section
              key={ex.id}
              className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <span className={`inline-flex rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}>
                    {ex.ref} · {MODULE_MAP[ex.moduleId].shortTitle}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{ex.title}</h2>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {(ex.moduleId === 'm1' || ex.id === 'ex-7-5') && (
                    <button
                      onClick={onToggleCalc}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/10 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 transition cursor-pointer"
                    >
                      <Calculator className="h-3.5 w-3.5" /> Calculatrice
                    </button>
                  )}
                  {(ex.moduleId === 'm6' || ex.id === 'ex-7-2') && (
                    <button
                      onClick={onOpenRiscvFormula}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" /> Formulaire RISC-V
                    </button>
                  )}
                  <button
                    onClick={() => onOpenModuleFiche(ex.moduleId)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Revoir Fiche M{MODULE_MAP[ex.moduleId].number}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {ex.prompt}
              </div>

              {count > 0 && (
                <div className="space-y-3">
                  {ex.steps.slice(0, count).map((step, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-emerald-500/25 bg-emerald-50/30 dark:bg-emerald-950/15 p-4 text-sm text-slate-700 dark:text-slate-300 space-y-2"
                    >
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        <ChevronDown className="h-3.5 w-3.5" /> {step.title}
                      </p>
                      <div>{step.body}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  {count < ex.steps.length ? (
                    <button
                      onClick={() => revealNext(ex.id, ex.steps.length)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {count === 0
                        ? `Voir l'étape 1 / ${ex.steps.length}`
                        : `Débloquer l'étape ${count + 1} / ${ex.steps.length}`}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Correction complète affichée
                    </span>
                  )}

                  {count < ex.steps.length && (
                    <button
                      onClick={() => setRevealedCount((prev) => ({ ...prev, [ex.id]: ex.steps.length }))}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
                    >
                      Tout révéler
                    </button>
                  )}
                </div>

                {count > 0 && (
                  <button
                    onClick={() => setRevealedCount((prev) => ({ ...prev, [ex.id]: 0 }))}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Remasquer
                  </button>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
