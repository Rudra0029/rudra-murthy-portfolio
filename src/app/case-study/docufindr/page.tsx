import type { Metadata } from 'next';
import DocuFindrContent from '../../../components/DocuFindrContent';

export const metadata: Metadata = {
  title: 'DocuFindr Case Study | Rudra Murthy — UI/UX Designer',
  description:
    'Deep-dive product design case study on DocuFindr: AI-assisted pre-denial healthcare claim validation platform for DME suppliers and specialty clinics.'
};

export default function DocuFindrCaseStudyPage() {
  return (
    <main className="min-h-screen bg-transparent text-[#F1F6FA] relative z-10">
      <DocuFindrContent isStandalonePage={true} />
    </main>
  );
}
