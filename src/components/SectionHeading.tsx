import { FadeIn } from './FadeIn';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-16">
      {label && (
        <FadeIn>
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-sage">
            {label}
          </span>
        </FadeIn>
      )}
      <FadeIn delay={0.1}>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mt-3 leading-tight">
          {title}
        </h2>
      </FadeIn>
      {subtitle && (
        <FadeIn delay={0.2}>
          <p className="mt-5 text-warm-light text-lg leading-relaxed">
            {subtitle}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
