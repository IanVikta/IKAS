import { Container } from '@/components/common/Container';
import { EditorialImage } from '@/components/common/EditorialImage';
import { StaggerGroup, StaggerItem } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { aboutData, type TeamMember } from '@/data/aboutData';
import { cn } from '@/utils/cn';

/**
 * Editorial team section: five portrait slots with a staggered vertical offset,
 * name + role captions and a one-line responsibility drawn from the company profile.
 * Names stay as placeholders until official details are supplied.
 */
export function TeamSection() {
  const { team } = aboutData;
  const members: readonly TeamMember[] = team.members;

  return (
    <section className="border-b border-border-subtle bg-surface-white py-14 lg:py-20">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={team.eyebrow} title={team.heading} />
          </div>
          <p className="text-base leading-relaxed text-ink-charcoal sm:text-lg lg:col-span-5">
            {team.description}
          </p>
        </div>

        <StaggerGroup
          stagger={0.09}
          className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5"
        >
          {members.map((member, idx) => (
            <StaggerItem
              key={member.role}
              className={cn(
                'group',
                // Editorial stagger: alternate cards sit lower on desktop
                idx % 2 === 1 && 'lg:mt-10'
              )}
            >
              <div className="relative">
                <EditorialImage
                  src={member.photoSrc}
                  aspect="4/5"
                  hoverZoom
                  placeholderCategory={`Team · 0${idx + 1}`}
                  placeholderLabel={`Portrait of ${member.role}`}
                  alt={`${member.role} of IKAS Integrated Facility Solutions Ltd`}
                />
                {/* Magenta accent bar draws across the portrait base on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand-primary transition-transform duration-300 group-hover:scale-x-100"
                />
              </div>

              <div className="mt-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-primary">
                  0{idx + 1}
                </p>
                <h3 className="mt-1 font-display text-base font-bold leading-snug text-ink-black sm:text-lg">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-ink-black/80">{member.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                  {member.focus}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
