export default function Home() {
  const faqs = [
    {
      q: "How does the scanner detect vulnerabilities?",
      a: "We check your installed plugin versions against the WPScan vulnerability database and known CVE records daily, alerting you the moment a risk is found."
    },
    {
      q: "Will scanning slow down my WordPress site?",
      a: "No. Scans run externally via your site's REST API and public endpoints — zero load on your server."
    },
    {
      q: "What happens when a vulnerability is found?",
      a: "You receive an instant email report with the affected plugin, severity rating, and recommended fix or patch version."
    }
  ];

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Daily automated scans · Plugin CVE checks · Malware detection
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop WordPress hacks <span className="text-[#58a6ff]">before they happen</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8">
          WP Shield runs daily security scans on your WordPress sites, checks every plugin against live vulnerability databases, and emails you a detailed report the moment a threat is detected.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start protecting your sites — $9/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>
      </section>

      {/* Feature highlights */}
      <section className="max-w-3xl w-full grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🔍", title: "Plugin CVE Scanning", desc: "Every plugin version checked against WPScan & NVD databases." },
          { icon: "🛡️", title: "Malware Signatures", desc: "Known malware patterns detected across your site files." },
          { icon: "📧", title: "Instant Email Alerts", desc: "Get notified the moment a vulnerability or threat is found." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Up to 10 WordPress sites",
              "Daily automated scans",
              "Plugin vulnerability checks",
              "Malware signature scanning",
              "Instant email alerts",
              "Detailed PDF reports"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-16" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} WP Shield. All rights reserved.
      </footer>
    </main>
  );
}
