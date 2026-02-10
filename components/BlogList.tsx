'use client';

import { useState, useMemo } from 'react';
import type { PostMeta } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import SearchInput from '@/components/SearchInput';
import Tag from '@/components/Tag';

interface BlogListProps {
  posts: PostMeta[];
  tags: string[];
}

export default function BlogList({ posts: allPosts, tags: allTags }: BlogListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Filter posts based on search and tag
  const filteredPosts = useMemo(() => {
    let posts = allPosts;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      posts = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.description.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by selected tag
    if (selectedTag) {
      posts = posts.filter((post) =>
        post.tags.map((t) => t.toLowerCase()).includes(selectedTag.toLowerCase())
      );
    }

    return posts;
  }, [searchQuery, selectedTag, allPosts]);

  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
      setSelectedTag(null); // Deselect if clicking the same tag
    } else {
      setSelectedTag(tag);
    }
  };

  return (
    <>
      {/* Search and Filters */}
      <section className="mx-auto max-w-reading px-6 mb-12">
        {/* Search Input */}
        <div className="mb-8">
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search posts by title, description, or tag..."
          />
        </div>

        {/* Tag Filters */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <span className="font-body font-medium text-slate-mid self-center">
              Filter by tag:
            </span>
            {allTags.map((tag) => (
              <Tag
                key={tag}
                tag={tag}
                active={selectedTag === tag}
                onClick={() => handleTagClick(tag)}
              />
            ))}
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="font-body text-sm text-burnt-sienna hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>
        )}
      </section>

      {/* Posts Grid */}
      <section className="mx-auto max-w-reading px-6 pb-24">
        {filteredPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="font-body text-lg text-slate-mid">
              {searchQuery || selectedTag
                ? 'No posts found matching your criteria. Try adjusting your search or filter.'
                : 'No posts available yet. Check back soon!'}
            </p>
          </div>
        )}
      </section>
    </>
  );
}
