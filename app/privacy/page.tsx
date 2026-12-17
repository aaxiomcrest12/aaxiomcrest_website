import type { Metadata } from 'next';
import { PageHead } from '@/components/Chrome';
import { company } from '@/lib/config';

export const metadata: Metadata = { title: 'Privacy Policy', description: `Privacy policy of ${company.name}.`, alternates: { canonical: '/privacy/' } };

const updated = '17 December 2026';

export default function Pr() {
  return (
    <>
      <PageHead title="Privacy Policy" lead={`Last updated: ${updated}`} crumbs={[['Privacy Policy', '/privacy/']]} />
      <section className="wrap py-20 max-w-3xl legal">
        <p>{company.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) respects your privacy. This policy explains what information we collect through this website, how we use it and the choices you have. It is written with reference to India&rsquo;s Digital Personal Data Protection Act, 2023.</p>
        <h2>1. Information we collect</h2>
        <ul>
          <li><strong>Information you give us:</strong> your name, email, phone number, company name and project details when you fill in our contact form, email us, call us or message us on WhatsApp.</li>
          <li><strong>Technical information:</strong> basic data such as browser type, device and pages visited, collected by our hosting provider for security and performance.</li>
        </ul>
        <h2>2. How we use your information</h2>
        <ul>
          <li>To reply to your enquiry and prepare proposals or estimates.</li>
          <li>To provide, manage and support the services you engage us for.</li>
          <li>To improve our website and services.</li>
          <li>To meet legal and regulatory obligations.</li>
        </ul>
        <p>We do not sell or rent your personal data to anyone.</p>
        <h2>3. WhatsApp, email and phone</h2>
        <p>When you contact us via WhatsApp, your messages are also handled under WhatsApp&rsquo;s own privacy policy. Messages and emails are used only to communicate with you about your enquiry or project.</p>
        <h2>4. Sharing</h2>
        <p>We may share information only with trusted service providers (such as hosting and email providers) who help us operate, under confidentiality obligations, or when required by law.</p>
        <h2>5. Data retention and security</h2>
        <p>We keep your information only as long as needed for the purposes above or as required by law, and we use reasonable technical and organisational measures to protect it.</p>
        <h2>6. Your rights</h2>
        <p>You may ask to access, correct or delete your personal data, or withdraw consent, at any time by contacting us using the details below.</p>
        <h2>7. Contact</h2>
        <p>Email: <a href={`mailto:${company.email}`}>{company.email}</a><br />Phone / WhatsApp: <a href={company.phoneHref}>{company.phone}</a></p>
        <h2>8. Changes</h2>
        <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
      </section>
    </>
  );
}
