import Link from 'next/link';
import type { BlogPost } from '@/data/blog';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="block no-underline group">
      <div className="bg-white rounded-[24px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] overflow-hidden">
        <div className="aspect-video relative overflow-hidden">
          <img
            src={post.cover}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 text-text-gray text-xs mb-3">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString('ru-RU')}
            </span>
            <span className="flex items-center gap-1">
              <User size={14} />
              {post.author}
            </span>
          </div>
          <h3 className="font-heading font-semibold text-xl text-text-dark mb-2 group-hover:text-primary-orange transition-colors">
            {post.title}
          </h3>
          <p className="text-text-gray text-sm leading-relaxed mb-4">{post.excerpt}</p>
          <div className="flex items-center gap-1 text-primary-orange font-medium text-sm">
            Читать далее <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </Link>
  );
}
