import Calculator from "./Calculator";

const SHARE = "https://wa.me/?text=" + encodeURIComponent("HMT Calculator: free shop calculator in Urdu and English\nhttps://www.hmtfinancialservices.com/calculator");

const faqs = [
  ["How do I fix a wrong number?", "Tap the number in the list, type the right amount and press Save. The total is worked out again straight away. You can also give it a name, such as Sugar or Rent."],
  ["How does the % key work?", "500 + 10% adds 10% of 500 and gives 550. 500 − 10% gives 450. 500 × 10% gives 50."],
  ["What do M+, M−, MR and MC do?", "M+ adds the total on screen to the memory and M− takes it away. MR brings the memory back as a number. MC empties it."],
  ["Who can see my figures?", "Nobody else. History, bills and cash counts are saved only in your own browser. They leave your phone only when you press Send yourself."],
  ["Does it work without internet?", "Yes, once you have opened this page online. Sending on WhatsApp still needs internet."],
];

export default function CalculatorPage() {
  return (
    <div className="bg-[#eef3fa] text-[#10203a]">
      <Calculator />
      <section className="mx-auto max-w-2xl px-5 pb-16 pt-10 print:hidden">
        <h1 className="text-3xl font-black">HMT Calculator</h1>
        <p className="mt-2 leading-relaxed text-[#43536c]">A free calculator for shopkeepers. Every number stays on screen, and you can also make a bill, count cash, and work out profit, discount, sales tax, weight price and instalments, in English or Urdu.</p>
        <h2 className="mt-8 text-2xl font-black">Questions</h2>
        <div className="mt-3 divide-y divide-[#cdd8e8]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-3">
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="pt-2 leading-relaxed text-[#43536c]">{a}</p>
            </details>
          ))}
        </div>
        <a href={SHARE} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-xl bg-[#0b2c5f] px-5 py-3 font-bold text-white hover:bg-[#123d80]">Share this calculator on WhatsApp</a>
        <p className="mt-6 text-sm text-[#43536c]">Made by HMT Financial and Digital Services</p>
      </section>
    </div>
  );
}
