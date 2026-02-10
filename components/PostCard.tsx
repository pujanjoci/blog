import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import { formatDateShort } from '@/lib/utils';
import type { PostMeta } from '@/lib/posts';
import Tag from './Tag';

interface PostCardProps {
  post: PostMeta;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group relative bg-white border border-gray-200 p-6 transition-all hover:border-burnt-sienna hover:shadow-lg hover:-translate-y-1">
      <Link href={`/blog/${post.slug}`} className="block">
        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.tags.slice(0, 3).map((tag) => (
              <Tag key={tag} tag={tag} size="sm" />
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="font-display text-2xl font-bold mb-3 group-hover:text-burnt-sienna transition-colors">
          {post.title}
        </h3>

        {/* Description */}
        <p className="text-slate-mid font-body mb-4 line-clamp-3">
          {post.description}
        </p>

        {/* Meta information */}
        <div className="flex items-center gap-4 text-sm text-slate-light">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <time dateTime={post.date}>{formatDateShort(post.date)}</time>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            <span>{post.readingTime} min read</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
