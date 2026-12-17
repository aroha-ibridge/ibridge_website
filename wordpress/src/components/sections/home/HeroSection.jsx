import { useEffect, useState } from 'react';

import { Button, Container, Section } from '../../ui';
import { PLATFORM_CUSTOMIZE_PROGRAMS_PATH } from '../../../constants/platformLinks';

const ROTATING_HEADLINES = [
  ['Visual', 'Learning'],
  ['Instant', 'Coding, Debugging'],
  ['Measuring', 'Competence'],
  ['Individual', 'Learners'],
  ['Corporate', 'Learners'],
  ['Institution', 'Learners'],
];

const FEATURE_ITEMS = [
  { icon: '/wp-content/uploads/2024/02/Group-145-1-1.png', label: 'Online/Offline Sessions' },
  { icon: '/wp-content/uploads/2024/02/Group-141.png', label: 'Industry Projects' },
];

const ASSOCIATION_BANNER = '/wp-content/uploads/2025/04/In-association-with-2000-x-500-px-768x192.webp';
const HERO_IMAGE = '/wp-content/uploads/2024/05/update-key.webp';

function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return undefined;

    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_HEADLINES.length);
    }, 2500);
    return () => window.clearInterval(interval);
  }, []);

  const [top, bottom] = ROTATING_HEADLINES[index];

  return (
    <Section tone="default" spacing="tight">
      <Container className="grid items-center gap-3 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* Left column: rotating headline + description + features + CTAs + banner */}
        <div className="flex flex-col gap-3 md:gap-6">
          <h1 className="tw-scope m-0 text-brand text-[clamp(1.6rem,7.2vw,2.25rem)] font-bold leading-[1.12] lg:text-[clamp(2.25rem,4vw,3.75rem)]">
            <span className="block">{top}</span>
            <span className="block">{bottom}</span>
          </h1>

          <p className="m-0 text-sm md:text-lg text-ink-muted leading-relaxed max-w-xl">
            Learn better and remember more with a mix of online and offline resources,
            guidance from mentors, and easy-to-follow programming videos.
          </p>

          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            {FEATURE_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 p-2 sm:gap-3 sm:p-3 rounded-xl bg-surface-soft border border-surface-border"
              >
                <img src={item.icon} alt="" className="w-8 h-8 sm:w-12 sm:h-12 object-contain shrink-0" />
                <div className="text-sm font-semibold text-ink leading-snug">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="primary" className="!h-11 !px-3 sm:!px-6" data-open-popup="17162">
              Enquire Now
            </Button>
            <Button href={PLATFORM_CUSTOMIZE_PROGRAMS_PATH} variant="outline" className="!h-11 !px-3 sm:!px-6">
              Customize Your Program
            </Button>
          </div>

          <div>
            <img
              src={ASSOCIATION_BANNER}
              alt="Partner organizations"
              className="block w-full !max-w-80 object-contain md:!max-w-md"
              width="768"
              height="192"
              decoding="async"
            />
          </div>
        </div>

        {/* Right column: hero animation */}
        <div className="flex justify-center md:justify-end">
          <img
            src={HERO_IMAGE}
            alt="iBridge learning illustration"
            className="w-full !max-w-72 object-contain md:!max-w-lg"
            width="760"
            height="637"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </Container>
    </Section>
  );
}

export default HeroSection;
