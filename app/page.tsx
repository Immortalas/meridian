import { Hero } from '@/components/sections/hero';
import { LogoMarquee } from '@/components/sections/marquee';
import { AboutStats } from '@/components/sections/about-stats';
import { Services } from '@/components/sections/services';
import { Bento } from '@/components/sections/bento';
import { Process } from '@/components/sections/process';
import { CaseStudies } from '@/components/sections/case-studies';
import { Team } from '@/components/sections/team';
import { Testimonials } from '@/components/sections/testimonials';
import { BlogPreview } from '@/components/sections/blog-preview';
import { QuoteForm } from '@/components/sections/quote-form';
import { Newsletter } from '@/components/sections/newsletter';
import { CtaBanner } from '@/components/sections/cta-banner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <AboutStats />
      <Services />
      <Bento />
      <Process />
      <CaseStudies />
      <Team />
      <Testimonials />
      <BlogPreview />
      <QuoteForm />
      <Newsletter />
      <CtaBanner />
    </>
  );
}
