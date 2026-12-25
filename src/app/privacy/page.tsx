import type { Metadata } from 'next';
import LegalPage from '@/components/sections/LegalPage';
import { CONTACT_EMAILS, LEGAL_ENTITY } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({ title: 'Privacy Policy', description: 'How WhiteGuava collects, uses and protects personal data, in line with the Digital Personal Data Protection Act, 2023.', path: '/privacy' });

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="24 December 2026"
      sections={[
        { h: 'Who we are', p: [`This website is operated by ${LEGAL_ENTITY.name} (LLPIN ${LEGAL_ENTITY.llpin}), Bengaluru, India ("WhiteGuava", "we"). We act as the data fiduciary for personal data collected through this website.`] },
        { h: 'What we collect', p: ['Details you give us in forms: your name, work email, phone number, company, job title and the information you choose to share about your needs.', 'Questions you type into the Ask WhiteGuava assistant, which are processed to generate an answer and are not used to identify you.', 'What you write or say on the consultation and support pages. An AI service turns it into a first plan, and it reaches our team only if you choose to send it. If you speak, your own browser turns your voice into text. We do not receive or keep the recording.', 'If you apply for a job: your resume, contact details and answers. They are emailed to our team and used only to consider you for work with us.', 'Basic technical data such as IP address and browser type, used to keep the site secure and prevent abuse.'] },
        { h: 'How we use it', p: ['To respond to consultation and support requests, to provide and improve our services, and to keep this website secure. We do not sell personal data.'] },
        { h: 'Sharing', p: ['We use trusted service providers to host this website, deliver email and run the AI assistant. They process data on our behalf under appropriate safeguards. We may disclose data where required by law.'] },
        { h: 'Retention', p: ['We keep enquiry data only for as long as needed to respond and maintain a business relationship, or as required by law, and then delete it.'] },
        { h: 'Your rights', p: [`Under the Digital Personal Data Protection Act, 2023 you may request access to, correction of, or erasure of your personal data, and withdraw consent. Write to ${CONTACT_EMAILS[0]} and we will respond within a reasonable time.`] },
        { h: 'Contact', p: [`Questions about this policy: ${CONTACT_EMAILS[0]}.`] },
      ]}
    />
  );
}
