import React, { useState } from 'react';
import {
  AlertTriangle,
  Cpu,
  Eye,
  EyeOff,
  Lightbulb,
  Play,
  Sparkles,
} from 'lucide-react';
import { LabId, ModuleId } from '../types';
import { MODULE_COLORS, MODULE_MAP, MODULES } from '../data/modules';
import { MathFormula } from './MathText';
import { Cloze } from './Cloze';

interface StudySheetsViewProps {
  selectedModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  onOpenLab: (lab: LabId) => void;
  onStartModuleQuiz: (id: ModuleId) => void;
}

const Callout: React.FC<{
  type: 'trap' | 'tip' | 'exam';
  title: string;
  children: React.ReactNode;
}> = ({ type, title, children }) => {
  const styles =
    type === 'trap'
      ? 'border-rose-500/30 bg-rose-50/70 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
      : type === 'exam'
      ? 'border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-950/30 text-indigo-900 dark:text-indigo-200'
      : 'border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200';
  const Icon = type === 'trap' ? AlertTriangle : type === 'exam' ? Sparkles : Lightbulb;

  return (
    <div className={`rounded-2xl border p-4 text-sm leading-relaxed ${styles}`}>
      <div className="mb-1.5 flex items-center gap-2 font-bold">
        <Icon className="h-4 w-4 shrink-0" />
        <span>{title}</span>
      </div>
      <div>{children}</div>
    </div>
  );
};

const CodeBlock: React.FC<{ label?: string; code: string }> = ({ label, code }) => (
  <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100">
    {label && (
      <div className="border-b border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </div>
    )}
    <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-slate-100">
      <code>{code}</code>
    </pre>
  </div>
);

export const StudySheetsView: React.FC<StudySheetsViewProps> = ({
  selectedModule,
  onSelectModule,
  onOpenLab,
  onStartModuleQuiz,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const mod = MODULE_MAP[selectedModule];
  const colors = MODULE_COLORS[selectedModule];

  return (
    <div className="space-y-6">
      {/* Top Control Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Fiches de Cours & Rappel Actif
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Active le mode « Examen sans notes » pour masquer toutes les formules et tester ta mémoire.
          </p>
        </div>

        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer shadow-sm ${
            clozeMode
              ? 'bg-indigo-600 text-white shadow-indigo-500/25 hover:bg-indigo-700'
              : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-indigo-400'
          }`}
        >
          {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          {clozeMode ? 'Mode Sans Notes : ACTIF' : 'Activer Mode Sans Notes'}
        </button>
      </div>

      {/* Module Tabs */}
      <div className="flex flex-wrap gap-2">
        {MODULES.map((m) => {
          const active = m.id === selectedModule;
          return (
            <button
              key={m.id}
              onClick={() => onSelectModule(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? `${MODULE_COLORS[m.id].badge} shadow-sm`
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono font-bold">M{m.number}</span>
              <span>{m.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Active Module Card */}
      <article className="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
        <header className="flex flex-col gap-4 border-b border-slate-100 dark:border-slate-800 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span
              className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 font-mono text-xs font-bold ${colors.badge}`}
            >
              Module {mod.number} · {mod.td}
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {mod.title}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{mod.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onStartModuleQuiz(mod.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:opacity-90 transition cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" /> Quiz M{mod.number}
            </button>
            <button
              onClick={() => onOpenLab(mod.labId)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${colors.badge}`}
            >
              <Cpu className="h-3.5 w-3.5" /> {mod.labLabel}
            </button>
          </div>
        </header>

        {/* ===================== MODULE 1 ===================== */}
        {selectedModule === 'm1' && (
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                1. Formules fondamentales de performance CPU
              </h3>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Temps d’exécution CPU
                  </p>
                  <Cloze active={clozeMode} block>
                    <MathFormula
                      block
                      tex="T_{\text{exec}} = N_{\text{inst}} \times \text{CPI} \times T_{\text{horloge}} = \frac{N_{\text{inst}} \times \text{CPI}}{f}"
                    />
                  </Cloze>
                  <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    <li>• <MathFormula tex="N_{\text{inst}}" /> : nombre total d’instructions exécutées.</li>
                    <li>• <MathFormula tex="\text{CPI}" /> : Cycles Per Instruction moyen.</li>
                    <li>• <MathFormula tex="T_{\text{horloge}} = \frac{1}{f}" /> : période en s (souvent ns).</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Cycles totaux & CPI moyen pondéré
                  </p>
                  <Cloze active={clozeMode} block>
                    <MathFormula block tex="N_{\text{cycles}} = N_{\text{inst}} \times \text{CPI} = T_{\text{exec}} \times f" />
                    <MathFormula block tex="\text{CPI}_{\text{moy}} = \sum_{i} \left(\text{CPI}_i \times \text{Fréquence}_i\right) = \frac{\sum_i (N_i \times \text{CPI}_i)}{N_{\text{total}}}" />
                  </Cloze>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Performance & Accélération (Speedup)
                  </p>
                  <Cloze active={clozeMode} block>
                    <MathFormula block tex="\text{Perf}_A = \frac{1}{T_A} \qquad ; \qquad \text{Accélération}(A/B) = \frac{\text{Perf}_A}{\text{Perf}_B} = \frac{T_B}{T_A}" />
                  </Cloze>
                  <p className="mt-1 text-xs text-slate-500">
                    Si <MathFormula tex="T_B / T_A = 1{,}5" />, alors A est <strong>1,5× plus rapide</strong> (soit <strong>50 %</strong> plus rapide).
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Rentabilité & MIPS
                  </p>
                  <Cloze active={clozeMode} block>
                    <MathFormula block tex="\text{Rentabilité} = \frac{\text{Perf}}{\text{Coût}} = \frac{1}{T_{\text{exec}} \times \text{Coût}}" />
                    <MathFormula block tex="\text{MIPS} = \frac{N_{\text{inst}}}{T_{\text{exec}} \times 10^6} = \frac{f}{\text{CPI} \times 10^6}" />
                  </Cloze>
                </div>
              </div>
            </section>

            <Callout type="trap" title="Piège classique d’examen — Le paradoxe des MIPS">
              Un score MIPS plus élevé ne garantit <strong>jamais</strong> un temps d’exécution plus court :
              un compilateur peut générer beaucoup plus d’instructions simples à faible CPI, ce qui{' '}
              <Cloze active={clozeMode}>augmente les MIPS</Cloze> tout en{' '}
              <Cloze active={clozeMode}>ralentissant le programme (T_exec plus grand)</Cloze>.
            </Callout>
          </div>
        )}

        {/* ===================== MODULE 2 ===================== */}
        {selectedModule === 'm2' && (
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                1. Bases, conversions et parité
              </h3>
              <ul className="space-y-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-4">
                <li>
                  • <strong>Binaire ↔ Octal (base 8) :</strong> regrouper par paquets de{' '}
                  <Cloze active={clozeMode}><strong>3 bits</strong></Cloze> depuis la droite (<MathFormula tex="2^3 = 8" />).
                </li>
                <li>
                  • <strong>Binaire ↔ Hexadécimal (base 16) :</strong> regrouper par paquets de{' '}
                  <Cloze active={clozeMode}><strong>4 bits</strong></Cloze> depuis la droite (<MathFormula tex="2^4 = 16" />).
                </li>
                <li>
                  • <strong>Base 10 → Base b :</strong> divisions euclidiennes successives par <MathFormula tex="b" />, lecture des restes de{' '}
                  <Cloze active={clozeMode}>bas en haut</Cloze>.
                </li>
                <li>
                  • <strong>Parité :</strong> en base 2 ⇔ <Cloze active={clozeMode}><MathFormula tex="d_0 = 0" /></Cloze> ; en{' '}
                  <strong>base 3 (base impaire)</strong> ⇔{' '}
                  <Cloze active={clozeMode}>la somme des chiffres <MathFormula tex="\sum d_i" /> est paire</Cloze>.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                2. Représentation des entiers sur n bits
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                  <p className="font-bold text-slate-900 dark:text-white">Non-signé & Signe + VA</p>
                  <p>• Non-signé : <Cloze active={clozeMode}><MathFormula tex="0 \text{ à } 2^n - 1" /></Cloze> (8 bits : 0 à 255).</p>
                  <p>• Signe + Valeur absolue : 1 bit signe (0=+, 1=-) + (n-1) bits valeur → <Cloze active={clozeMode}>deux zéros (+0 et -0)</Cloze>.</p>
                  <p>• Excès à K (biaisé) : on stocke <Cloze active={clozeMode}><MathFormula tex="x + K" /> en non-signé</Cloze>.</p>
                </div>
                <div className="rounded-2xl border border-sky-500/30 bg-sky-50/50 dark:bg-sky-950/20 p-4 space-y-1.5">
                  <p className="font-bold text-sky-900 dark:text-sky-200">Complément à 2 (standard universel)</p>
                  <p>• Intervalle : <Cloze active={clozeMode}><MathFormula tex="[-2^{n-1},\; 2^{n-1}-1]" /></Cloze> (8 bits : -128 à +127).</p>
                  <p>• Méthode <MathFormula tex="-x" /> : inverser tous les bits (C1), puis <Cloze active={clozeMode}>ajouter 1</Cloze>.</p>
                  <p className="text-xs text-sky-800 dark:text-sky-300">
                    <strong>Astuce rapide :</strong> partir de la droite, recopier jusqu’au <Cloze active={clozeMode}>premier 1 inclus</Cloze>, puis inverser tous les bits à gauche.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                3. Drapeaux de l’ALU (Flags) après addition
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { flag: 'ZF', name: 'Zero Flag', rule: '1 si résultat == 0' },
                  { flag: 'SF', name: 'Sign Flag', rule: '1 si résultat < 0 (MSB = 1)' },
                  { flag: 'CF', name: 'Carry Flag', rule: 'Retenue sortante ⇒ débordement NON-SIGNÉ' },
                  { flag: 'OF', name: 'Overflow Flag', rule: 'pos+pos→nég ou nég+nég→pos ⇒ débordement SIGNÉ (C2)' },
                ].map((f) => (
                  <div
                    key={f.flag}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5"
                  >
                    <span className="font-mono text-base font-extrabold text-sky-600 dark:text-sky-400">
                      {f.flag}
                    </span>
                    <p className="text-[11px] font-semibold text-slate-500">{f.name}</p>
                    <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <Cloze active={clozeMode}>{f.rule}</Cloze>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                4. UTF-8 & Alignement naturel d’une `struct` en C
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <p className="font-bold text-slate-900 dark:text-white">Codage UTF-8 (1 à 4 octets)</p>
                  <p className="text-xs">• ASCII (1 octet) : <code className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5"><Cloze active={clozeMode}>0xxxxxxx</Cloze></code></p>
                  <p className="text-xs">• 4 octets (21 bits, ex <code className="font-mono">U+1F600</code>) :</p>
                  <Cloze active={clozeMode} block>
                    <code className="block rounded-lg bg-slate-900 px-3 py-2 font-mono text-xs text-emerald-400">
                      11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
                    </code>
                  </Cloze>
                </div>
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                  <p className="font-bold text-slate-900 dark:text-white">Alignement `struct` en C</p>
                  <p className="text-xs">• Chaque champ de taille <em>k</em> commence à un multiple de <em>k</em> (<code className="font-mono">char:1, short:2, int:4, double:8</code>).</p>
                  <p className="text-xs">• Insertion d’octets de bourrage (<Cloze active={clozeMode}><strong>padding</strong></Cloze>) si nécessaire.</p>
                  <p className="text-xs">• Taille totale = multiple de <Cloze active={clozeMode}><strong>l’alignement du plus grand champ</strong></Cloze>.</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================== MODULE 3 ===================== */}
        {selectedModule === 'm3' && (
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Lois de De Morgan & Absorption
                </p>
                <Cloze active={clozeMode} block>
                  <MathFormula block tex="\overline{A + B} = \overline{A} \cdot \overline{B} \qquad ; \qquad \overline{A \cdot B} = \overline{A} + \overline{B}" />
                  <MathFormula block tex="A + A \cdot B = A \qquad ; \qquad A + \overline{A} \cdot B = A + B" />
                </Cloze>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Formes canoniques
                </p>
                <p>
                  • <strong>FND (Somme de produits / Mintermes) :</strong> lignes où la sortie vaut{' '}
                  <Cloze active={clozeMode}><strong>1</strong> (OU de termes ET)</Cloze>.
                </p>
                <p>
                  • <strong>FNC (Produit de sommes / Maxtermes) :</strong> lignes où la sortie vaut{' '}
                  <Cloze active={clozeMode}><strong>0</strong> (ET de termes OU, variables inversées)</Cloze>.
                </p>
                <p>
                  • <strong>Portes universelles :</strong> <Cloze active={clozeMode}><code className="font-mono font-bold">NAND</code> et <code className="font-mono font-bold">NOR</code></Cloze> (double négation + De Morgan).
                </p>
              </div>
            </section>

            <Callout type="exam" title="Règles d’or des Tableaux de Karnaugh">
              <ul className="space-y-1 text-xs sm:text-sm">
                <li>
                  1. <strong>Ordre impératif (Code de Gray) :</strong>{' '}
                  <Cloze active={clozeMode}>
                    <code className="font-mono font-bold">00, 01, 11, 10</code>
                  </Cloze>{' '}
                  (un seul bit change entre voisins).
                </li>
                <li>
                  2. <strong>Regroupements :</strong> rectangles de taille puissance de 2 (<Cloze active={clozeMode}>1, 2, 4, 8, 16</Cloze>) incluant les <code className="font-mono">1</code> et les <code className="font-mono">X</code> si utile.
                </li>
                <li>
                  3. <strong>Géométrie torique :</strong> bord gauche ↔ bord droit, haut ↔ bas (et les 4 coins ensemble !).
                </li>
                <li>
                  4. <strong>Lecture :</strong> on conserve uniquement les variables qui <Cloze active={clozeMode}>ne changent pas</Cloze> dans le bloc.
                </li>
              </ul>
            </Callout>

            <section className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <p className="font-bold text-slate-900 dark:text-white">Binaire ↔ Code de Gray (4 bits, tout XOR)</p>
                <Cloze active={clozeMode} block>
                  <MathFormula block tex="g_3 = b_3, \quad g_2 = b_3 \oplus b_2, \quad g_1 = b_2 \oplus b_1, \quad g_0 = b_1 \oplus b_0" />
                </Cloze>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <p className="font-bold text-slate-900 dark:text-white">Additionneur 1 bit (Full Adder)</p>
                <Cloze active={clozeMode} block>
                  <MathFormula block tex="S = A \oplus B \oplus R_e \qquad ; \qquad R_s = A \cdot B + R_e \cdot (A \oplus B)" />
                </Cloze>
              </div>
            </section>
          </div>
        )}

        {/* ===================== MODULE 4 ===================== */}
        {selectedModule === 'm4' && (
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <p className="font-bold text-slate-900 dark:text-white">Bascules & Moore vs Mealy</p>
                <p>• 1 bascule = 1 bit mémoire sur <code className="font-mono">CLOCK</code>. Pour N états, il faut <Cloze active={clozeMode}><MathFormula tex="2^k \ge N" /></Cloze> bascules.</p>
                <p>• <strong>Moore :</strong> sortie dépend <Cloze active={clozeMode}>uniquement de l’état actuel</Cloze> (dans les bulles).</p>
                <p>• <strong>Mealy :</strong> sortie dépend de l’état ET des entrées (sur les flèches).</p>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                <p className="font-bold text-slate-900 dark:text-white">Méthode universelle en 5 étapes</p>
                <ol className="list-decimal list-inside space-y-0.5 text-xs">
                  <li>Diagramme d’états (bulles + flèches).</li>
                  <li>Coder les états sur <em>k</em> bits (<MathFormula tex="q_{k-1}\dots q_0" />) et les entrées.</li>
                  <li>Table de transitions (<MathFormula tex="q'" />) et table de sortie.</li>
                  <li>Équations d’entrée des bascules via <strong>Karnaugh</strong>.</li>
                  <li>Dessin du circuit (portes → bascules → boucle de retour des <MathFormula tex="q" />).</li>
                </ol>
              </div>
            </section>

            {/* Excitation Table */}
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Les 3 types de bascules & Tables d’excitation (<MathFormula tex="q \to q'" />)
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-2.5">Bascule</th>
                      <th className="px-4 py-2.5">Fonctionnement au top CLOCK</th>
                      <th className="px-4 py-2.5">Table d’excitation (<MathFormula tex="q \to q'" />)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr>
                      <td className="px-4 py-3 font-mono font-bold text-amber-600 dark:text-amber-400">D (Data)</td>
                      <td className="px-4 py-3">Recopie <code className="font-mono">D</code> (<MathFormula tex="q' = D" />).</td>
                      <td className="px-4 py-3 font-mono"><Cloze active={clozeMode}>D = q' (aucune conversion !)</Cloze></td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono font-bold text-amber-600 dark:text-amber-400">T (Toggle)</td>
                      <td className="px-4 py-3"><code className="font-mono">0</code> = inchangé ; <code className="font-mono">1</code> = inverse le bit.</td>
                      <td className="px-4 py-3 font-mono"><Cloze active={clozeMode}>T = q ⊕ q' (0 si stable, 1 si change)</Cloze></td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono font-bold text-amber-600 dark:text-amber-400">JK</td>
                      <td className="px-4 py-3">
                        <code className="font-mono">00</code>=Mém · <code className="font-mono">10</code>=Set(1) · <code className="font-mono">01</code>=Reset(0) · <code className="font-mono">11</code>=Toggle(<MathFormula tex="\overline{q}" />)
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">
                        <Cloze active={clozeMode}>0→0: 0,X | 0→1: 1,X | 1→0: X,1 | 1→1: X,0</Cloze>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <Callout type="tip" title="Astuce mécanique JK & Choix D vs JK">
              • Si <MathFormula tex="q = 0" /> : copier <Cloze active={clozeMode}><MathFormula tex="q'" /> dans J, mettre X dans K</Cloze>.<br />
              • Si <MathFormula tex="q = 1" /> : mettre <Cloze active={clozeMode}>X dans J, copier <MathFormula tex="\overline{q'}" /> dans K</Cloze>.<br />
              • <strong>D vs JK :</strong> D est plus rapide à calculer (1 tableau/bascule), mais JK utilise souvent <strong>moins de portes</strong> grâce aux <code className="font-mono">X</code> dans Karnaugh.
            </Callout>

            {/* Digicode ABD */}
            <section className="rounded-2xl border border-amber-500/25 bg-amber-50/40 dark:bg-amber-950/15 p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Exemple résolu : Digicode <code className="font-mono">ABD</code> (Ex 4.1)
              </h3>
              <p className="text-xs">
                <strong>4 états Moore :</strong> E₀(00, S=0) rien → E₁(01, S=0) reçu A → E₂(10, S=0) reçu AB → E₃(11, S=1) reçu ABD.
                <br />
                <strong>4 touches :</strong> A=00, B=01, C=10, D=11. <strong>Sortie :</strong> <Cloze active={clozeMode}><MathFormula tex="S = q_1 \cdot q_0" /></Cloze>.
              </p>
              <Cloze active={clozeMode} block>
                <MathFormula block tex="D_1 = \overline{q_1}\,q_0\,\overline{e_1}\,e_0 + q_1\,\overline{q_0}\,e_1\,e_0 \qquad ; \qquad D_0 = \overline{e_1}\,\overline{e_0} + q_1\,\overline{q_0}\,e_1\,e_0" />
                <MathFormula block tex="J_1 = q_0\,\overline{e_1}\,e_0 \quad ; \quad K_1 = q_0 + \overline{e_1} + \overline{e_0} \quad ; \quad J_0 = \overline{e_1}\,\overline{e_0} + q_1\,e_1\,e_0 \quad ; \quad K_0 = e_1 + e_0" />
              </Cloze>
            </section>
          </div>
        )}

        {/* ===================== MODULE 5 ===================== */}
        {selectedModule === 'm5' && (
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                1. Les 5 blocs d’un cycle — Hamilton PC-8
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  { n: '1', name: 'PC + RAM', desc: 'PC donne l’adresse à la RAM → découpe op, ri, Imm5.' },
                  { n: '2', name: 'Controller', desc: 'Lit op (décodeur) → enableWrite, IncOrDec, isJmp, isIsz, isStp.' },
                  { n: '3', name: 'RegFile', desc: 'Lit $ri via MUX → ALU. Écrit cible via Décodeur + enableWrite.' },
                  { n: '4', name: 'ALU', desc: 'Calcule +1 ou -1 et sort le drapeau eq0 (1 si $ri == 0).' },
                  { n: '5', name: 'nextAddrLogic', desc: 'PC+1, PC+2 (isIsz & eq0), Imm5 (isJmp) ou figé (isStp).' },
                ].map((b) => (
                  <div
                    key={b.n}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5"
                  >
                    <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                      Bloc {b.n}
                    </span>
                    <p className="mt-0.5 font-mono text-sm font-bold text-slate-900 dark:text-white">
                      {b.name}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <Cloze active={clozeMode}>{b.desc}</Cloze>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <Callout type="exam" title="Les 3 réflexes d’examen imparables">
              <ul className="space-y-1">
                <li>• <strong>Décodeur</strong> = <Cloze active={clozeMode}>écriture (1 numéro active 1 seul registre)</Cloze></li>
                <li>• <strong>MUX</strong> = <Cloze active={clozeMode}>choix / lecture (plusieurs entrées, 1 seule passe)</Cloze></li>
                <li>• <strong><code className="font-mono">CLOCK</code> vs <code className="font-mono">en</code></strong> : <Cloze active={clozeMode}>CLOCK = QUAND (synchronisation), en = QUI (autorisation d’écriture)</Cloze></li>
              </ul>
            </Callout>

            <section className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-violet-500/25 bg-violet-50/40 dark:bg-violet-950/20 p-4 space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white">
                  Méthode : Ajouter <code className="font-mono">clr i</code> (opcode 101) sur PC-8
                </h4>
                <ol className="list-decimal list-inside space-y-1 text-xs">
                  <li><strong>Codage :</strong> Format R (<code className="font-mono">op=101, ri, 00</code>).</li>
                  <li><strong>Blocs inchangés :</strong> <Cloze active={clozeMode}>RAM, RegFile et nextAddrLogic</Cloze>.</li>
                  <li><strong>Controller :</strong> ajouter <code className="font-mono">clr</code> au <code className="font-mono">OR</code> de <code className="font-mono">enableWrite</code> + sortir <Cloze active={clozeMode}><code className="font-mono">isClr</code> (sortie 5 du décodeur)</Cloze>.</li>
                  <li><strong>ALU :</strong> ajouter un <Cloze active={clozeMode}>MUX 2→1 commandé par isClr</Cloze> entre le résultat normal (<code className="font-mono">0</code>) et la constante <code className="font-mono">00</code> (<code className="font-mono">1</code>).</li>
                  <li><strong>Circuit principal :</strong> relier le fil <code className="font-mono">isClr</code> du Controller vers l’ALU.</li>
                </ol>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white">
                  Classique TD 6 : Ajouter <code className="font-mono">jal rd, Imm20</code> sur RISC-V
                </h4>
                <p className="text-xs">
                  Deux actions simultanées : sauvegarder <Cloze active={clozeMode}><code className="font-mono">PC + 4</code> dans <code className="font-mono">rd</code></Cloze>, et sauter à <Cloze active={clozeMode}><code className="font-mono">PC + SignExt(Imm20 &lt;&lt; 1)</code></Cloze>.
                </p>
                <ul className="space-y-1 text-xs">
                  <li>• Ajouter un signal de contrôle <Cloze active={clozeMode}><code className="font-mono">Jump</code></Cloze>.</li>
                  <li>• Ajouter un <strong>MUX dans l’IFU</strong> pour choisir l’adresse de saut.</li>
                  <li>• Étendre le <strong>MUX <code className="font-mono">MemtoReg</code> de 2 à 3 entrées</strong> pour écrire <code className="font-mono">PC + 4</code> dans le banc de registres (<code className="font-mono">RegWr = 1</code>).</li>
                </ul>
              </div>
            </section>
          </div>
        )}

        {/* ===================== MODULE 6 ===================== */}
        {selectedModule === 'm6' && (
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                1. Registres et conventions RISC-V (32 bits)
              </h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { reg: 'x0 (zero)', role: 'Toujours égal à 0 (câblé)' },
                  { reg: 'x1 (ra)', role: 'Return Address (adresse de retour)' },
                  { reg: 'x2 (sp)', role: 'Stack Pointer (descend : addi sp, sp, -16)' },
                  { reg: 'a0 – a7 (x10–x17)', role: 'Arguments de fonction & retours (a0, a1)' },
                  { reg: 't0 – t6', role: 'Temporaires (non sauvegardés par l’appelée)' },
                  { reg: 's0 – s11', role: 'Sauvegardés (préservés via pile si modifiés)' },
                ].map((r) => (
                  <div
                    key={r.reg}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3"
                  >
                    <p className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">{r.reg}</p>
                    <p className="mt-1 text-xs">
                      <Cloze active={clozeMode}>{r.role}</Cloze>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                2. Variables globales & Tableaux (<code className="font-mono">.data</code> / <code className="font-mono">.text</code>)
              </h3>
              <CodeBlock
                label="RISC-V — Déclaration & Accès mémoire"
                code={`.data
x:      .word 42                # int x = 42; (4 octets)
tab:    .word 10, 20, 30, 40    # int tab[4] = {10, 20, 30, 40};
lettre: .byte 'A'               # char lettre = 'A'; (1 octet)
msg:    .asciz "Bonjour"        # chaîne terminée par '\\0'

.text
main:
    la t1, x            # Charge l'ADRESSE de x
    lw t0, 0(t1)        # Charge la VALEUR (42) dans t0
    addi t0, t0, 1      # t0 = 43
    sw t0, 0(t1)        # Écrit la nouvelle valeur dans x
    la t2, tab          # Adresse de base de tab
    lw t3, 8(t2)        # tab[2] -> décalage = 2 * 4 = 8 octets`}
              />
            </section>

            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                3. Les 4 patrons de traduction C++ → RISC-V
              </h3>
              <div className="grid gap-4 lg:grid-cols-2">
                <CodeBlock
                  label="A. if / else (tester la condition INVERSE !)"
                  code={`# if (t0 == t1) a0 = 1; else a0 = 0;
    bne t0, t1, sinon   # Condition inverse !=
    li a0, 1
    j fin_si            # Ne pas tomber dans else !
sinon:
    li a0, 0
fin_si:`}
                />
                <CodeBlock
                  label="B. Boucle while (condition inverse de sortie)"
                  code={`# while (t0 < t1) { t0 = t0 + 1; }
debut_while:
    bge t0, t1, fin_while  # Si t0 >= t1 -> sortie
    addi t0, t0, 1
    j debut_while
fin_while:`}
                />
                <CodeBlock
                  label="C. Boucle for sur tableau (+4 octets par int)"
                  code={`    li t0, 0            # sum = 0
    li t1, 0            # i = 0
    li t2, 10           # limite = 10
    la t3, tab          # t3 = &tab[0]
debut_for:
    bge t1, t2, fin_for
    lw t4, 0(t3)        # tab[i]
    add t0, t0, t4
    addi t3, t3, 4      # +4 octets (int suivant)
    addi t1, t1, 1      # ++i
    j debut_for
fin_for:`}
                />
                <CodeBlock
                  label="D. Fonction non-feuille / récursive (Pile sp)"
                  code={`ma_fonction:
    addi sp, sp, -8     # Réserve 8 octets
    sw ra, 4(sp)        # Sauvegarde ra
    sw a0, 0(sp)        # Sauvegarde a0
    jal ra, autre_f     # Appel (écrase ra !)
    lw a0, 0(sp)        # Restaure a0
    lw ra, 4(sp)        # Restaure ra
    addi sp, sp, 8      # Libère la pile
    ret                 # = jalr zero, 0(ra)`}
                />
              </div>
            </section>
          </div>
        )}

        {/* ===================== MODULE 7 ===================== */}
        {selectedModule === 'm7' && (
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                1. Les 5 étages du Pipeline
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {[
                  { st: 'IF', title: 'Instruction Fetch', desc: 'Lit RAM[PC], calcule PC+4' },
                  { st: 'ID', title: 'Decode', desc: 'Décode + lit rs1, rs2' },
                  { st: 'EX', title: 'Execute', desc: 'Calcul ALU / adresse' },
                  { st: 'MEM', title: 'Memory', desc: 'Lit (lw) ou écrit (sw) RAM' },
                  { st: 'WB', title: 'Write Back', desc: 'Écrit le résultat dans rd' },
                ].map((s, idx) => (
                  <div
                    key={s.st}
                    className="rounded-2xl border border-teal-500/25 bg-teal-50/40 dark:bg-teal-950/20 p-3 text-center"
                  >
                    <span className="font-mono text-base font-extrabold text-teal-600 dark:text-teal-400">
                      {idx + 1}. {s.st}
                    </span>
                    <p className="text-[11px] font-semibold text-slate-500">{s.title}</p>
                    <p className="mt-1 text-xs">
                      <Cloze active={clozeMode}>{s.desc}</Cloze>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white">Aléas de données (RAW)</h4>
                <p className="text-xs">• <strong>Sans forwarding :</strong> il faut <Cloze active={clozeMode}><strong>2 nop</strong></Cloze> entre écriture (WB cycle 5) et lecture (ID cycle 3).</p>
                <p className="text-xs">• <strong>Avec forwarding (EX→EX, MEM→EX) :</strong> 0 bulle entre deux ALU, mais <Cloze active={clozeMode}><strong>1 bulle obligatoire après un lw</strong></Cloze> (<em>load-use hazard</em> : donnée prête seulement après MEM).</p>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white">Aléas de contrôle (beq, bne)</h4>
                <p className="text-xs">• Décision du saut connue seulement après EX (ou ID selon l’archi).</p>
                <p className="text-xs">• Si le saut est pris, les instructions déjà chargées dans le pipeline doivent être annulées (<Cloze active={clozeMode}><strong>flush</strong></Cloze>).</p>
              </div>
            </section>

            <section className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                  Wait States & Hiérarchie L1 / L2
                </p>
                <Cloze active={clozeMode} block>
                  <MathFormula block tex="T_{\text{bus}} = \frac{1}{f_{\text{bus}}} \quad ; \quad \text{Cycles} = \left\lceil \frac{T_{\text{RAM}}}{T_{\text{bus}}} \right\rceil \quad ; \quad \text{WS} = \text{Cycles} - 1" />
                  <MathFormula block tex="\text{Accès RAM (avec L1 } h_1 \text{ et L2 } h_2) = (1 - h_1) \times (1 - h_2)" />
                </Cloze>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                  Cache Direct-Mapped (N blocs de K mots)
                </p>
                <Cloze active={clozeMode} block>
                  <MathFormula block tex="\text{Bloc} = \lfloor \text{Adresse\_mot} / K \rfloor" />
                  <MathFormula block tex="\text{Index} = \text{Bloc} \bmod N_{\text{blocs}} \qquad ; \qquad \text{Tag} = \lfloor \text{Bloc} / N_{\text{blocs}} \rfloor" />
                </Cloze>
                <p className="text-xs">
                  <strong>Hit</strong> ssi <Cloze active={clozeMode}>Valid == 1 ET Tag stocké == Tag demandé</Cloze>. Sinon <strong>Miss</strong> (charge tout le bloc).
                </p>
              </div>
            </section>
          </div>
        )}
      </article>
    </div>
  );
};
