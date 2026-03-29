import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const articles = [
  {
    title: '5 Breathwork Techniques for Instant Calm',
    excerpt: 'Simple, science-backed breathing exercises you can practice anywhere — at your desk, in traffic, or before a difficult conversation.',
    image: 'https://img.vibestack.site/s/woman%20breathing%20exercise%20calm/600/400',
    category: 'Mindfulness',
    readTime: '5 min read',
    date: 'Mar 15, 2026',
  },
  {
    title: 'Recognizing Burnout Before It Recognizes You',
    excerpt: 'The early warning signs are subtle. Learn to read your body\'s signals and intervene before exhaustion takes hold.',
    image: 'https://img.vibestack.site/s/tired%20person%20desk%20burnout/600/400',
    category: 'Burnout',
    readTime: '7 min read',
    date: 'Mar 8, 2026',
  },
  {
    title: 'The Art of Saying No Without Guilt',
    excerpt: 'Boundaries aren\'t walls — they\'re bridges to healthier relationships. A compassionate guide to protecting your energy.',
    image: 'https://img.vibestack.site/s/peaceful%20woman%20boundary%20nature/600/400',
    category: 'Boundaries',
    readTime: '6 min read',
    date: 'Feb 28, 2026',
  },
];

export function ResourcesSection() {
  return (
    <section id="resources" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Resources"
          title="Nourish your mind"
          subtitle="Curated articles, guides, and reflections to support your wellness journey between sessions."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article, i) => (
            <FadeIn key={article.title} delay={i * 0.15}>
              <Card className="group border-border/50 bg-cream/80 hover:bg-white hover:shadow-lg transition-all duration-500 cursor-pointer h-full rounded-2xl overflow-hidden">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="secondary" className="bg-sage-light/60 text-sage-dark text-xs font-medium rounded-full px-3">
                      {article.category}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-warm-light">
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-3 group-hover:text-sage transition-colors duration-300">
                    {article.title}
                  </h3>
                  <p className="text-warm-light text-sm leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sage font-medium text-sm group-hover:gap-3 transition-all duration-300">
                    Read article <ArrowRight className="w-4 h-4" />
                  </span>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
