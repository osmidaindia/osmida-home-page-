import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Service", description: "Terms governing use of Osmida Home Services and Osmida AI.", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="November 2026">
      <p>By using osmida.com or any Osmida platform, you agree to these terms.</p>
      <section><h2>Our services</h2><p>Osmida Home Services connects households with verified home help. Osmida AI provides WhatsApp AI assistants, lead qualification, booking and dashboards for businesses.</p></section>
      <section><h2>Your responsibilities</h2><ul><li>Provide accurate information and use the services lawfully.</li><li>Do not misuse, disrupt or attempt unauthorised access to our platforms.</li><li>Keep your account details secure.</li></ul></section>
      <section><h2>Service partners &amp; AI output</h2><p>Home service providers are independent partners. AI assistants may occasionally produce inaccurate responses; businesses should review critical decisions.</p></section>
      <section><h2>Payments</h2><p>Fees, where applicable, are shown before you confirm a booking or subscription.</p></section>
      <section><h2>Liability</h2><p>To the extent permitted by law, Osmida is not liable for indirect or consequential losses arising from use of the services.</p></section>
      <section><h2>Changes &amp; governing law</h2><p>We may update these terms from time to time. These terms are governed by the laws of India.</p></section>
      <section><h2>Contact</h2><p>Email <a className="text-sky-300 underline" href="mailto:osmidaindia@gmail.com">osmidaindia@gmail.com</a>.</p></section>
    </LegalPage>
  );
}
