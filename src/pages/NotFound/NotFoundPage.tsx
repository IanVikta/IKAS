import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { SeoHead } from '@/components/common/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The page you requested could not be found on IKAS Integrated Facility Solutions Ltd."
      />
      <section className="py-24 lg:py-32">
        <Container className="max-w-2xl text-center">
          <p className="eyebrow text-brand-primary">Error 404</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink-black sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-charcoal">
            The page you are looking for may have been moved or does not exist. Return to the
            homepage or explore our facility and event solutions.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button to="/" className="w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Button>
            <Button to="/contact" variant="outline" className="w-full sm:w-auto">
              <span>Contact Us</span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
