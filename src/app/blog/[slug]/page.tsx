import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { blogPosts } from '@/data/blog';
import { Calendar, User, ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} — Планета детства`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <>
      <Section className="bg-bg-warm pt-8">
        <Container>
          <Button as="link" href="/blog" variant="secondary" className="mb-6">
            <ArrowLeft size={18} className="mr-2" />
            Назад к новостям
          </Button>

          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 text-text-gray text-sm mb-4">
              <span className="flex items-center gap-1">
                <Calendar size={16} />
                {new Date(post.date).toLocaleDateString('ru-RU', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-1">
                <User size={16} />
                {post.author}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-text-dark leading-tight mb-8">
              {post.title}
            </h1>

            <div className="aspect-video rounded-[24px] overflow-hidden relative mb-8">
              <img
                src={post.cover}
                alt={post.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              {post.content.split('\n').filter(Boolean).map((paragraph, i) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <h3 key={i} className="font-heading font-semibold text-xl text-text-dark mt-6 mb-3">
                      {paragraph.replace(/\*\*/g, '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  return (
                    <li key={i} className="text-text-gray ml-4 mb-1">
                      {paragraph.replace('- ', '')}
                    </li>
                  );
                }
                if (/^\d+\./.test(paragraph)) {
                  return (
                    <li key={i} className="text-text-gray ml-4 mb-1 list-decimal">
                      {paragraph.replace(/^\d+\.\s*/, '')}
                    </li>
                  );
                }
                return (
                  <p key={i} className="text-text-gray leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-bg-warm text-primary-orange text-sm rounded-[40px] font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
