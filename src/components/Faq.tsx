import { ChevronDown } from "lucide-react";

const items = [
  ["What is Osmida?", "Osmida is one company with two divisions: Osmida Home Services for verified home help and booking, and Osmida AI for 24/7 WhatsApp AI automation for businesses."],
  ["Which languages does Real Estate AI reply in?", "English, Telugu, Tenglish, Hindi, Tamil and Kannada, including natural mixes and voice notes."],
  ["How do I book Home Services?", "Osmida Home Services is launching soon. Stay tuned — online booking will open shortly."],
  ["I'm a builder or developer. How do I get started?", "Tap “Launch Real Estate AI” to reach the Real Estate AI platform, or email us and we'll set up a live demo."],
  ["When will Clinic AI be available?", "Clinic AI, our appointment scheduling and WhatsApp clinic desk, is coming soon."],
  ["How is my data handled?", "Please read our Privacy Policy for how we collect, use and protect information."],
] as const;

export default function Faq() {
  return (
    <div className="space-y-3">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0} className="group rounded-2xl bg-white p-5 ring-1 ring-black/5 transition open:shadow-lg">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {q}<ChevronDown size={20} className="shrink-0 text-accent transition group-open:rotate-180" />
          </summary>
          <p className="mt-3 text-ink/70">{a}</p>
        </details>
      ))}
    </div>
  );
}
