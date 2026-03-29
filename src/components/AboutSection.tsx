import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';
import { Heart, Award, BookOpen, Sparkles } from 'lucide-react';

const credentials = [
  { icon: Award, label: 'ICF Certified Coach (PCC)' },
  { icon: BookOpen, label: 'M.A. Clinical Psychology' },
  { icon: Heart, label: '12+ Years Experience' },
  { icon: Sparkles, label: 'MBSR Certified Instructor' },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-lavender/30 to-sage-light/30 rounded-[2rem] blur-xl" />
              <div className="relative rounded-[2rem] overflow-hidden aspect-[3/4]">
                <img
                  src="https://img.vibestack.site/s/woman%20meditation%20peaceful%20garden/700/930"
                  alt="Elena in a peaceful garden setting, embodying mindfulness"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-lavender/40 rounded-full blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-sage/10 rounded-full blur-xl" />
            </div>
          </FadeIn>

          <div>
            <FadeIn>
              <span className="text-sm font-medium tracking-[0.2em] uppercase text-sage">
                About Elena
              </span>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mt-3 mb-6 leading-tight">
                Guiding you back to{' '}
                <span className="italic text-sage">yourself</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-warm-light text-lg leading-relaxed mb-6">
                I believe that within every person lies an innate capacity for peace, resilience, 
                and joy. My role isn't to fix you — it's to help you reconnect with the wisdom 
                you already carry.
              </p>
            </FadeIn>
            <FadeIn delay={0.25}>
              <p className="text-warm-light text-lg leading-relaxed mb-8">
                After spending a decade in clinical psychology, I transitioned to wellness coaching 
                because I saw how powerful it is when people are met with compassion rather than 
                diagnosis. My approach blends evidence-based techniques with deep, intuitive listening.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <blockquote className="border-l-2 border-sage/40 pl-6 py-2 mb-10">
                <p className="font-serif text-xl italic text-foreground leading-relaxed">
                  "Healing isn't about becoming someone new. It's about coming home to who you've always been."
                </p>
              </blockquote>
            </FadeIn>
            <FadeIn delay={0.35}>
              <div className="grid grid-cols-2 gap-4">
                {credentials.map((cred) => (
                  <div key={cred.label} className="flex items-center gap-3 p-3 rounded-xl bg-sage-light/40">
                    <cred.icon className="w-5 h-5 text-sage flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">{cred.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
