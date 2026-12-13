import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Binary, Plus, Trash2 } from 'lucide-react';

type SubTab = 'alu' | 'struct' | 'utf8';

interface StructField {
  id: string;
  name: string;
  type: 'char' | 'short' | 'int' | 'double';
  size: number;
  color: string;
}

const FIELD_TYPES: Record<StructField['type'], { size: number; color: string }> = {
  char: { size: 1, color: 'bg-sky-500 text-white' },
  short: { size: 2, color: 'bg-emerald-500 text-white' },
  int: { size: 4, color: 'bg-indigo-500 text-white' },
  double: { size: 8, color: 'bg-violet-600 text-white' },
};

function toBin8(n: number): string {
  return (n & 0xff).toString(2).padStart(8, '0');
}

function toSigned8(n: number): number {
  const v = n & 0xff;
  return v >= 128 ? v - 256 : v;
}

function layoutStruct(fields: StructField[]) {
  const bytes: { label: string; isPadding: boolean; color: string }[] = [];
  let maxAlign = 1;
  fields.forEach((f) => {
    maxAlign = Math.max(maxAlign, f.size);
    const pad = (f.size - (bytes.length % f.size)) % f.size;
    for (let i = 0; i < pad; i++) {
      bytes.push({ label: 'PAD', isPadding: true, color: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-dashed border-rose-400/50' });
    }
    for (let i = 0; i < f.size; i++) {
      bytes.push({ label: f.name, isPadding: false, color: f.color });
    }
  });
  const endPad = (maxAlign - (bytes.length % maxAlign)) % maxAlign;
  for (let i = 0; i < endPad; i++) {
    bytes.push({ label: 'END', isPadding: true, color: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-dashed border-amber-400/50' });
  }
  const padCount = bytes.filter((b) => b.isPadding).length;
  return { bytes, total: bytes.length, maxAlign, padCount };
}

export const BinaryStructLab: React.FC = () => {
  const [tab, setTab] = useState<SubTab>('alu');

  // ALU 8-bit state
  const [aVal, setAVal] = useState(96); // 0110 0000 (+96)
  const [bVal, setBVal] = useState(64); // 0100 0000 (+64) -> OF=1, CF=0!

  // Struct C state
  const [fields, setFields] = useState<StructField[]>([
    { id: '1', name: 'a', type: 'char', ...FIELD_TYPES.char },
    { id: '2', name: 'b', type: 'int', ...FIELD_TYPES.int },
    { id: '3', name: 'c', type: 'char', ...FIELD_TYPES.char },
    { id: '4', name: 'd', type: 'double', ...FIELD_TYPES.double },
  ]);

  // UTF-8 state
  const [charInput, setCharInput] = useState('😀');

  // ALU calculations
  const sum = aVal + bVal;
  const res8 = sum & 0xff;
  const cf = sum > 255 ? 1 : 0;
  const zf = res8 === 0 ? 1 : 0;
  const sf = (res8 & 0x80) !== 0 ? 1 : 0;
  const of = ((aVal & 0x80) === (bVal & 0x80) && (aVal & 0x80) !== (res8 & 0x80)) ? 1 : 0;

  // Quick -A trick breakdown
  const binA = toBin8(aVal);
  const lastOneIdx = binA.lastIndexOf('1');
  const negA = (-aVal) & 0xff;
  const binNegA = toBin8(negA);

  // Struct layout & optimal layout
  const currentLayout = useMemo(() => layoutStruct(fields), [fields]);
  const optimalLayout = useMemo(
    () => layoutStruct([...fields].sort((x, y) => y.size - x.size)),
    [fields]
  );

  // UTF-8 encoding
  const utf8Info = useMemo(() => {
    const cp = charInput.codePointAt(0) ?? 0x1f600;
    const hex = `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`;
    const encoder = new TextEncoder();
    const bytes = Array.from(encoder.encode(String.fromCodePoint(cp)));
    const template =
      bytes.length === 1
        ? ['0xxxxxxx']
        : bytes.length === 2
        ? ['110xxxxx', '10xxxxxx']
        : bytes.length === 3
        ? ['1110xxxx', '10xxxxxx', '10xxxxxx']
        : ['11110xxx', '10xxxxxx', '10xxxxxx', '10xxxxxx'];
    return {
      char: String.fromCodePoint(cp),
      cp,
      hex,
      cpBin: cp.toString(2),
      bytes,
      template,
    };
  }, [charInput]);

  const toggleBit = (val: number, setter: (v: number) => void, bitPos: number) => {
    setter(val ^ (1 << (7 - bitPos)));
  };

  const addField = (type: StructField['type']) => {
    const nextChar = String.fromCharCode(97 + (fields.length % 26));
    setFields((prev) => [
      ...prev,
      { id: `${Date.now()}`, name: nextChar, type, ...FIELD_TYPES[type] },
    ]);
  };

  const moveField = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= fields.length) return;
    const copy = [...fields];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setFields(copy);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Binary className="h-5 w-5 text-sky-500" /> Lab 2 — Binaire, Flags ALU, Struct C & UTF-8
          </h2>
          <p className="text-xs text-slate-500">
            Manipule les bits en direct pour comprendre CF vs OF, le padding mémoire C et le codage UTF-8.
          </p>
        </div>
        <div className="flex gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          {[
            { id: 'alu' as SubTab, label: 'C2 & Flags ALU' },
            { id: 'struct' as SubTab, label: 'Alignement struct C' },
            { id: 'utf8' as SubTab, label: 'Encodeur UTF-8' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === t.id
                  ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: ALU & 2's COMPLEMENT */}
      {tab === 'alu' && (
        <div className="space-y-5">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Clique sur les bits de A et B pour les inverser
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => { setAVal(96); setBVal(64); }}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Débordement Signé (OF=1, CF=0)
                </button>
                <button
                  onClick={() => { setAVal(200); setBVal(100); }}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Débordement Non-Signé (CF=1, OF=0)
                </button>
                <button
                  onClick={() => { setAVal(128); setBVal(128); }}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  ZF=1, CF=1, OF=1 (-128 + -128)
                </button>
              </div>
            </div>

            {[
              { label: 'Opérande A', val: aVal, setter: setAVal },
              { label: 'Opérande B', val: bVal, setter: setBVal },
            ].map((op) => (
              <div key={op.label} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-[170px]">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{op.label}</p>
                  <p className="font-mono text-[11px] text-slate-500">
                    Non-signé : <strong>{op.val}</strong> · C2 : <strong>{toSigned8(op.val)}</strong> · 0x
                    {op.val.toString(16).toUpperCase().padStart(2, '0')}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  {toBin8(op.val)
                    .split('')
                    .map((bit, i) => (
                      <button
                        key={i}
                        onClick={() => toggleBit(op.val, op.setter, i)}
                        className={`h-10 w-9 rounded-xl font-mono text-sm font-bold transition cursor-pointer ${
                          i === 0 ? 'ring-1 ring-amber-400/50 ' : ''
                        }${
                          bit === '1'
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                        }`}
                        title={i === 0 ? 'Bit de signe (MSB)' : `Bit ${7 - i}`}
                      >
                        {bit}
                      </button>
                    ))}
                </div>
              </div>
            ))}

            {/* Result row */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-[170px]">
                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Résultat A + B (8 bits)</p>
                <p className="font-mono text-[11px] text-slate-500">
                  Non-signé : <strong>{res8}</strong> (vrai: {sum}) · C2 :{' '}
                  <strong>{toSigned8(res8)}</strong> (vrai: {toSigned8(aVal) + toSigned8(bVal)})
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {cf === 1 && (
                  <span className="mr-1 rounded-lg bg-rose-500/15 px-2 py-1 font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                    CF=1
                  </span>
                )}
                {toBin8(res8)
                  .split('')
                  .map((bit, i) => (
                    <div
                      key={i}
                      className={`flex h-10 w-9 items-center justify-center rounded-xl font-mono text-sm font-bold ${
                        bit === '1'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {bit}
                    </div>
                  ))}
              </div>
            </div>

            {/* 4 ALU Flags */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: 'ZF', v: zf, desc: zf ? 'Résultat nul (= 0)' : 'Résultat non nul' },
                { k: 'SF', v: sf, desc: sf ? 'MSB = 1 (négatif en C2)' : 'MSB = 0 (positif en C2)' },
                { k: 'CF', v: cf, desc: cf ? 'Débordement NON-SIGNÉ !' : 'OK en non-signé' },
                { k: 'OF', v: of, desc: of ? 'Débordement SIGNÉ (C2) !' : 'OK en signé C2' },
              ].map((f) => (
                <div
                  key={f.k}
                  className={`rounded-2xl border p-3.5 transition ${
                    f.v
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono">
                    <span className="font-bold">{f.k}</span>
                    <span className="text-lg font-extrabold">{f.v}</span>
                  </div>
                  <p className="mt-1 text-[11px]">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Astuce Rapide Opposé -A */}
          <div className="rounded-3xl border border-sky-500/25 bg-sky-50/40 dark:bg-sky-950/15 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Astuce rapide du Complément à 2 : calculer <code className="font-mono">-A</code> ({toSigned8(aVal)} → {toSigned8(negA)})
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Depuis la droite, on <strong>garde identiques</strong> les bits verts jusqu’au premier <code className="font-mono">1</code> inclus, et on <strong>inverse</strong> tous les bits ambrés à gauche :
            </p>
            <div className="flex flex-wrap items-center gap-4 font-mono text-sm">
              <div className="flex gap-1">
                {binA.split('').map((b, i) => (
                  <span
                    key={i}
                    className={`rounded-lg px-2 py-1 font-bold ${
                      lastOneIdx === -1 || i >= lastOneIdx
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>
              <span className="font-bold text-slate-400">→ -A =</span>
              <div className="flex gap-1">
                {binNegA.split('').map((b, i) => (
                  <span
                    key={i}
                    className={`rounded-lg px-2 py-1 font-bold ${
                      lastOneIdx === -1 || i >= lastOneIdx
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 text-white'
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: C STRUCT ALIGNMENT */}
      {tab === 'struct' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(['char', 'short', 'int', 'double'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => addField(t)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 font-mono text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> {t} ({FIELD_TYPES[t].size}B)
                </button>
              ))}
            </div>
            <button
              onClick={() => setFields((f) => [...f].sort((a, b) => b.size - a.size))}
              className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              Optimiser l’ordre (taille ↓)
            </button>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Field list */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Déclaration C (réordonne avec ↑/↓)
              </p>
              <div className="space-y-1.5">
                {fields.map((f, idx) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-mono"
                  >
                    <span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{f.type}</span>{' '}
                      {f.name}; <span className="text-slate-400">({f.size}B)</span>
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => moveField(idx, -1)}
                        className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => moveField(idx, 1)}
                        className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setFields((prev) => prev.filter((x) => x.id !== f.id))}
                        className="rounded p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Memory Map */}
            <div className="lg:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                  sizeof = <span className="text-indigo-600 dark:text-indigo-400">{currentLayout.total} octets</span>{' '}
                  <span className="text-xs font-normal text-slate-500">
                    (dont {currentLayout.padCount} octets de padding · alignement max = {currentLayout.maxAlign})
                  </span>
                </p>
                {currentLayout.total > optimalLayout.total && (
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                    Optimal possible : {optimalLayout.total} octets !
                  </span>
                )}
              </div>

              <div className="grid grid-cols-8 gap-1.5">
                {currentLayout.bytes.map((b, i) => (
                  <div
                    key={i}
                    className={`flex flex-col items-center justify-center rounded-xl border py-2 font-mono text-[11px] font-bold ${b.color}`}
                  >
                    <span className="text-[9px] opacity-70">+{i}</span>
                    <span>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UTF-8 */}
      {tab === 'utf8' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Caractère :
              <input
                type="text"
                value={charInput}
                onChange={(e) => setCharInput(e.target.value || 'A')}
                className="ml-2 w-20 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-center text-lg"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { ch: 'A', lbl: 'A (1B ASCII)' },
                { ch: 'é', lbl: 'é (2B)' },
                { ch: '€', lbl: '€ (3B)' },
                { ch: '😀', lbl: '😀 U+1F600 (4B cours)' },
              ].map((p) => (
                <button
                  key={p.ch}
                  onClick={() => setCharInput(p.ch)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {p.lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4 space-y-3 font-mono text-xs">
            <p>
              Code point : <strong className="text-sky-600 dark:text-sky-400">{utf8Info.hex}</strong>{' '}
              (décimal {utf8Info.cp}) · Binaire brut : <strong>{utf8Info.cpBin}</strong> ({utf8Info.cpBin.length} bits)
            </p>
            <p>
              Taille UTF-8 : <strong>{utf8Info.bytes.length} octet{utf8Info.bytes.length > 1 ? 's' : ''}</strong>
            </p>

            <div className="grid gap-2 sm:grid-cols-4">
              {utf8Info.bytes.map((byte, idx) => {
                const bin = byte.toString(2).padStart(8, '0');
                const tpl = utf8Info.template[idx];
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1 text-center"
                  >
                    <p className="text-[10px] text-slate-400">Octet {idx + 1} · 0x{byte.toString(16).toUpperCase().padStart(2, '0')}</p>
                    <p className="text-[11px] text-slate-500">{tpl}</p>
                    <p className="text-sm font-bold tracking-wider">
                      {bin.split('').map((b, bi) => (
                        <span
                          key={bi}
                          className={
                            tpl[bi] === 'x'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-500'
                          }
                        >
                          {b}
                        </span>
                      ))}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] font-sans text-slate-500">
              En <span className="text-rose-500 font-bold">rouge</span> : les bits de préfixe UTF-8. En{' '}
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">vert</span> : les bits utiles du code point répartis dans le modèle !
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
