import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/page-header';
import { Team } from '@/components/sections/team';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = {
  title: 'Team',
  description: 'Meet the senior operators, designers and engineers behind Meridian.',
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our people"
        title="The team behind the work."
        subtitle="Senior operators across strategy, design, engineering and AI."
      />
      <Team />
      <CtaBanner />
    </>
  );
}
