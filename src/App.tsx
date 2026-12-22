const STAGES = [
  'PasteNewCode_PPRE',
  'PasteNewCode_STEP0',
  'PasteNewCode_STEP1',
  'PasteNewCode_STEP2A',
  'PasteNewCode_STEP2B',
  'PasteNewCode_STEP2C',
  'PasteNewCode_STEP3',
  'PasteNewCode_STEP4A',
  'PasteNewCode_STEP4B',
  'PasteNewCode_STEP4C',
  'PasteNewCode_STEP4D',
  'PasteNewCode_RESULTS',
];

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-neutral-950 text-neutral-100 px-6 py-12">
      <div className="max-w-lg w-full border-t border-neutral-800 pt-8">
        <p className="text-xs tracking-[0.25em] uppercase text-neutral-500 mb-3">
          SynchroTokyo
        </p>
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
          RL4CO.ipynb
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          Combined Colab notebook assembled verbatim from all 12 stages in{' '}
          <span className="text-neutral-200 font-mono text-xs">synchrotokyo-reasoning/docs</span>.
        </p>

        <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs font-mono text-neutral-400 border-y border-neutral-800/80 py-5">
          {STAGES.map((stage, idx) => (
            <li key={stage} className="flex items-center gap-2">
              <span className="text-neutral-600 w-5 text-right">{idx + 1}.</span>
              <span className="text-neutral-300">{stage}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-center gap-4">
          <a
            href="/download/RL4CO.ipynb"
            download="RL4CO.ipynb"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-neutral-950 text-sm font-medium hover:bg-neutral-200 transition-colors"
          >
            Download RL4CO.ipynb
          </a>
          <span className="text-xs text-neutral-500">62,003 lines · 12 code cells</span>
        </div>
      </div>
    </main>
  );
}
