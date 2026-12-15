import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { StaggerGroup, StaggerItem } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ServiceCard } from '@/components/services/ServiceCard';
import { homeData } from '@/data/homeData';

export function ServicesSection() {
  const { services } = homeData;

  return (
    <section className="border-b border-border-subtle bg-surface-white py-14 lg:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.heading}
            description={services.description}
          />
          <div className="shrink-0">
            <Button to="/services" variant="outline">
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>

        <StaggerGroup stagger={0.08} className="mt-9 grid gap-6 md:grid-cols-2 lg:gap-8">
          {services.items.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
