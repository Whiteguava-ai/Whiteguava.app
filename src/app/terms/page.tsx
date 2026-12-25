import type { Metadata } from 'next';
import LegalPage from '@/components/sections/LegalPage';
import { LEGAL_ENTITY, TRADEMARK_NOTICE } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Terms of Service', description: 'The terms that apply when you use the WhiteGuava website: general information, the AI assistant, intellectual property, liability and governing law.', path: '/terms' });

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms"
      updated="24 December 2026"
      sections={[
        { h: 'About these terms', p: [`These terms govern your use of this website, operated by ${LEGAL_ENTITY.name}. By using the site you agree to them. Client engagements are governed by separate written agreements.`] },
        { h: 'Information on this site', p: ['Content is provided for general information about our services and may change without notice. It is not professional advice for your specific situation. Interface examples on this site are illustrative.'] },
        { h: 'AI assistant', p: ['The Ask WhiteGuava assistant generates answers automatically from this website’s content and may make mistakes. Confirm important details with our team.'] },
        { h: 'Intellectual property', p: ['The WhiteGuava name, logo and site content belong to us. You may not copy or reuse them without permission.', TRADEMARK_NOTICE] },
        { h: 'Liability', p: ['To the extent permitted by law, we are not liable for losses arising from use of this website.'] },
        { h: 'Governing law', p: ['These terms are governed by the laws of India, and courts in Bengaluru, Karnataka have jurisdiction.'] },
      ]}
    />
  );
}
