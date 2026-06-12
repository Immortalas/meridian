import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/page-header';
import { CaseStudies } from '@/components/sections/case-studies';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Real results across fintech, healthcare and SaaS — with the metrics to prove it.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case studies"
        title="Outcomes, not opinions."
        subtitle="Filter by industry and explore the measurable impact we create."
      />
      <CaseStudies />
      <CtaBanner />
    </>
  );
}
