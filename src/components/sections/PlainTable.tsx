/** A small comparison table. The first column names each row. */
export default function PlainTable({ title, head, rows, fit = false }: { title: string; head: string[]; rows: string[][]; /** Show every column on a phone instead of scrolling sideways. */ fit?: boolean }) {
  const cell = fit ? 'px-3 py-4 md:px-6 md:py-5' : 'px-6 py-5';
  return (
    <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-label={title}>
      <h2 className="t-h2 max-w-[20ch]">{title}</h2>
      <div className="mt-10 overflow-x-auto rounded-3xl shadow-[inset_0_0_0_1px_var(--color-line)]" tabIndex={0} role="region" aria-label={title}>
        <table className={`w-full border-collapse text-left ${fit ? 'text-[0.9rem] leading-snug md:text-base' : 'min-w-[34rem]'}`}>
          <thead className="bg-bg-2">
            <tr>{head.map((h, i) => <th key={i} scope="col" className={`${cell} font-semibold`}>{h || <span className="sr-only">Question</span>}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-line align-top">
                <th scope="row" className={`${cell} font-semibold`}>{r[0]}</th>
                {r.slice(1).map((c, i) => <td key={i} className={`${cell} text-fg-2`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
