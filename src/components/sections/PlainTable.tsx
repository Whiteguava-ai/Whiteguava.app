/** A small comparison table. The first column names each row. */
export default function PlainTable({ title, head, rows }: { title: string; head: string[]; rows: string[][] }) {
  return (
    <section className="shell pb-[clamp(4rem,8vw,7rem)]" aria-label={title}>
      <h2 className="t-h2 max-w-[20ch]">{title}</h2>
      <div className="mt-10 overflow-x-auto rounded-3xl shadow-[inset_0_0_0_1px_var(--color-line)]" tabIndex={0} role="region" aria-label={title}>
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <thead className="bg-bg-2">
            <tr>{head.map((h, i) => <th key={i} scope="col" className="px-6 py-5 font-semibold">{h || <span className="sr-only">Question</span>}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-t border-line align-top">
                <th scope="row" className="px-6 py-5 font-semibold">{r[0]}</th>
                {r.slice(1).map((c, i) => <td key={i} className="px-6 py-5 text-fg-2">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
