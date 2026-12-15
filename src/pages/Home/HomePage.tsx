import { SeoHead } from '@/components/common/SeoHead';
import { CeoMessageSection } from '@/components/sections/CeoMessageSection';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { homeData } from '@/data/homeData';
import { ApproachSection } from '@/pages/Home/sections/ApproachSection';
import { CompanyIntroSection } from '@/pages/Home/sections/CompanyIntroSection';
import { EventsSpotlightSection } from '@/pages/Home/sections/EventsSpotlightSection';
import { HeroSection } from '@/pages/Home/sections/HeroSection';
import { QualityAssuranceSection } from '@/pages/Home/sections/QualityAssuranceSection';
import { ServicesSection } from '@/pages/Home/sections/ServicesSection';
import { WhyChooseSection } from '@/pages/Home/sections/WhyChooseSection';

export default function HomePage() {
  const { finalCta } = homeData;

  return (
    <>
      <SeoHead
        title="IKAS Integrated Facility Solutions Ltd | Clean Spaces. Exceptional Service."
        description="IKAS Integrated Facility Solutions Ltd delivers professional residential and corporate cleaning, hygiene, facility support, and full event planning, coordination and management in Uganda."
        path="/"
      />

      <HeroSection />
      <CompanyIntroSection />
      <ServicesSection />
      <WhyChooseSection />
      <ApproachSection />
      <EventsSpotlightSection />
      <QualityAssuranceSection />
      <CeoMessageSection tone="white" />

      <CtaBanner
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        description={finalCta.description}
        primaryCtaLabel={finalCta.primaryCtaLabel}
        primaryCtaTo={finalCta.primaryCtaTo}
        secondaryCtaLabel={finalCta.secondaryCtaLabel}
        secondaryCtaTo={finalCta.secondaryCtaTo}
        theme="neutral"
      />
    </>
  );
}
