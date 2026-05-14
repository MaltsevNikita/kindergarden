import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { blogPosts } from '@/data/blog';
import BlogCard from '@/components/blog/BlogCard';

export const metadata: Metadata = {
  title: 'Новости — Планета детства',
  description: 'Новости и полезные статьи детского образовательного центра Планета детства.',
};

export default function BlogPage() {
  return (
    <>
      <Section className="bg-bg-warm pt-8">
        <Container>
          <div className="text-center mb-4">
            <p className="text-primary-orange font-semibold text-lg mb-2 font-heading">Новости</p>
            <h1 className="text-4xl md:text-5xl font-bold text-text-dark leading-tight mb-4">
              Новости и полезные статьи
            </h1>
            <p className="text-text-gray max-w-2xl mx-auto">
              Советы педагогов, новости центра и полезная информация для родителей.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
