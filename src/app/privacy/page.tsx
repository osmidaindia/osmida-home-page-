import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Osmida Home Services and Osmida AI collect, use and protect your information.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="November 2026">
      <p>This policy explains how Osmida (&quot;we&quot;, &quot;us&quot;) handles personal information across Osmida Home Services and Osmida AI, including home.osmida.com, partner.osmida.com and realestate.osmida.com.</p>
      <section><h2>Information we collect</h2><ul><li>Contact details such as name, phone number and email.</li><li>Booking details, addresses and service preferences for Home Services.</li><li>Messages, enquiries and scheduling data processed by our WhatsApp AI assistants on behalf of business clients.</li><li>Basic technical data such as device, browser and usage information.</li></ul></section>
      <section><h2>How we use it</h2><ul><li>To deliver, schedule and improve our services.</li><li>To verify service partners and keep households safe.</li><li>To provide dashboards and reports to business clients.</li><li>To respond to support requests and meet legal obligations.</li></ul></section>
      <section><h2>Sharing</h2><p>We do not sell personal data. We share it only with service partners or business clients involved in your request, trusted infrastructure providers, or where required by law.</p></section>
      <section><h2>Security &amp; retention</h2><p>We use reasonable technical and organisational safeguards and keep data only as long as needed for the purposes above.</p></section>
      <section><h2>Your choices</h2><p>You may request access, correction or deletion of your data by contacting us.</p></section>
      <section><h2>Contact</h2><p>Email <a className="text-sky-300 underline" href="mailto:osmidaindia@gmail.com">osmidaindia@gmail.com</a>.</p></section>
    </LegalPage>
  );
}
