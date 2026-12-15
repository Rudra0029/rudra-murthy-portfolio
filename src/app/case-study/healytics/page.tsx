import type { Metadata } from 'next';
import HealyticsContent from '../../../components/HealyticsContent';

export const metadata: Metadata = {
  title: 'Healytics Case Study | Rudra Murthy — UI/UX Designer',
  description:
    'Product design case study on Healytics: A clean, data-focused hospital management dashboard concept designed with Poppins typography and a functional healthcare color system.'
};

export default function HealyticsCaseStudyPage() {
  return (
    <main className="min-h-screen bg-transparent text-[#F1F6FA] relative z-10">
      <HealyticsContent isStandalonePage={true} />
    </main>
  );
}
