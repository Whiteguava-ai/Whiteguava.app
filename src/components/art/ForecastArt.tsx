/** Forecast chart illustration: actuals, forecast and the reorder point. Sample data. */
export default function ForecastArt() {
  return (
    <div aria-hidden className="rounded-[2.25rem] bg-white p-7 shadow-[var(--shadow-soft)] md:p-9">
      <div className="flex items-baseline justify-between"><p className="text-lg font-bold">Stock on hand</p><p className="text-sm text-fg-3">Sample data</p></div>
      <svg viewBox="0 0 480 250" className="mt-6 w-full" fill="none">
        {[40, 100, 160, 220].map((y) => <path key={y} d={`M0 ${y}H480`} stroke="#17191d" strokeOpacity=".08" />)}
        <path d="M0 160H480" stroke="#17191d" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="5 6" />
        <text x="0" y="150" fontSize="14" fontWeight="600" fill="#50555e">Reorder point</text>
        <path d="M0 52C50 50 80 78 130 84S210 98 260 116" stroke="#17191d" strokeWidth="4" strokeLinecap="round" />
        <path d="M260 116C320 138 370 176 470 214L470 236C370 206 320 162 260 116Z" fill="#c8102e" fillOpacity=".12" />
        <path d="M260 116C320 146 370 190 470 224" stroke="#c8102e" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 9" />
        <circle cx="342" cy="160" r="16" fill="#c8102e" fillOpacity=".18" style={{ transformOrigin: '342px 160px', animation: 'breathe 2.4s ease-in-out infinite' }} />
        <circle cx="342" cy="160" r="7" fill="#c8102e" stroke="#fff" strokeWidth="3" />
      </svg>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-bg-2 px-5 py-4">
        <p className="font-semibold">Transfer 120 units from Mysuru</p>
        <span className="rounded-full bg-fg px-4 py-2 text-sm font-semibold text-white">Awaiting approval</span>
      </div>
    </div>
  );
}
