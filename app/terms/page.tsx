import type { Metadata } from 'next';
import { PageHead } from '@/components/Chrome';
import { company } from '@/lib/config';

export const metadata: Metadata = { title: 'Terms of Use', description: `Terms of use for the ${company.name} website.`, alternates: { canonical: '/terms/' } };

export default function Terms() {
  return (
    <>
      <PageHead title="Terms of Use" lead="Last updated: 17 December 2026" crumbs={[['Terms of Use', '/terms/']]} />
      <section className="wrap py-20 max-w-3xl legal">
        <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>
        <h2>1. Use of the website</h2>
        <p>This website provides information about {company.name} and our services. You agree not to misuse it, attempt to gain unauthorised access, or use it for any unlawful purpose.</p>
        <h2>2. Intellectual property</h2>
        <p>All content on this website, including text, graphics, logos and design, belongs to {company.name} unless stated otherwise, and may not be copied or reused without written permission.</p>
        <h2>3. Information only</h2>
        <p>Content on this website is for general information. Project scope, pricing, timelines and deliverables are agreed separately in a written proposal or contract.</p>
        <h2>4. Third-party links</h2>
        <p>This website may link to third-party services such as WhatsApp. We are not responsible for their content or practices.</p>
        <h2>5. Limitation of liability</h2>
        <p>To the extent permitted by law, {company.name} is not liable for any loss arising from use of this website.</p>
        <h2>6. Governing law</h2>
        <p>These terms are governed by the laws of India.</p>
        <h2>7. Contact</h2>
        <p>Questions? Email <a href={`mailto:${company.email}`}>{company.email}</a> or call <a href={company.phoneHref}>{company.phone}</a>.</p>
      </section>
    </>
  );
}
