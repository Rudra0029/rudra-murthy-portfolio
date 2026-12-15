import type { Metadata } from 'next';
import TrippoContent from '../../../components/TrippoContent';

export const metadata: Metadata = {
  title: 'Trippo Case Study | Rudra Murthy — UI/UX Designer',
  description:
    'Deep-dive product design case study on Trippo: AI-powered mobile trip planning application designed with Poppins typography and 12+ high-fidelity screens.'
};

export default function TrippoCaseStudyPage() {
  return (
    <main className="min-h-screen bg-transparent text-[#F1F6FA] relative z-10">
      <TrippoContent isStandalonePage={true} />
    </main>
  );
}
