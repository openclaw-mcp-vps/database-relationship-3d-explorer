export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs uppercase tracking-widest">
          Database Tools
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Explore Database Relationships in{" "}
          <span className="text-[#58a6ff]">Interactive 3D Space</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your schema or connection string and instantly navigate a live 3D graph where tables are nodes, foreign keys are edges, and query paths light up on demand.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $19/mo
        </a>
        <div className="mt-16 rounded-xl border border-[#30363d] bg-[#161b22] p-8 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-[#58a6ff] text-2xl mb-2">&#9672;</div>
              <h3 className="font-semibold text-white mb-1">3D Schema Graph</h3>
              <p className="text-sm text-[#8b949e]">Tables float as nodes in 3D space. Drag, zoom, and rotate to explore your entire schema at once.</p>
            </div>
            <div>
              <div className="text-[#58a6ff] text-2xl mb-2">&#9656;</div>
              <h3 className="font-semibold text-white mb-1">Query Path Highlight</h3>
              <p className="text-sm text-[#8b949e]">Run a query and watch the join path illuminate across the graph in real time.</p>
            </div>
            <div>
              <div className="text-[#58a6ff] text-2xl mb-2">&#9670;</div>
              <h3 className="font-semibold text-white mb-1">Any Database</h3>
              <p className="text-sm text-[#8b949e]">Supports PostgreSQL, MySQL, SQLite, and raw SQL schema files via connection string or file upload.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-xl border border-[#58a6ff] bg-[#161b22] p-8 text-center">
          <div className="text-[#58a6ff] text-5xl font-bold mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Unlimited schema uploads</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Interactive 3D visualization</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Query path highlighting</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> PostgreSQL, MySQL, SQLite support</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Shareable graph links</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold hover:bg-[#79b8ff] transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which databases are supported?</h3>
            <p className="text-sm text-[#8b949e]">PostgreSQL, MySQL, and SQLite via connection string, plus any database via raw SQL schema file upload.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Is my connection string stored?</h3>
            <p className="text-sm text-[#8b949e]">No. Connection strings are used only to read schema metadata and are never persisted on our servers.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I share my 3D graph with teammates?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Every graph gets a unique shareable link so your whole team can explore the schema together.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} Database Relationship 3D Explorer. All rights reserved.
      </footer>
    </main>
  );
}
