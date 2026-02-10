import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getAllPosts, getFeaturedPosts } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const featuredPosts = getFeaturedPosts(3);
  const latestPosts = getAllPosts().slice(0, 6);

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="mx-auto max-w-reading px-6 py-24 md:py-32">
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-5 w-5 text-burnt-sienna" />
              <span className="text-sm font-body font-semibold text-burnt-sienna uppercase tracking-wider">
                Welcome
              </span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Thoughts on Code,
              <br />
              Design & Creativity
            </h1>
            
            <p className="font-body text-xl md:text-2xl text-slate-mid max-w-2xl mb-8 leading-relaxed">
              A personal space for exploring web development, design principles, and creative coding. 
              Writing about what I learn and create.
            </p>
            
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 bg-burnt-sienna text-white font-body font-semibold px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all hover:gap-3 group"
            >
              Explore Articles
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        {/* Featured Posts Section */}
        {featuredPosts.length > 0 && (
          <section className="mx-auto max-w-reading px-6 py-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">
              Featured Articles
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => (
                <div
                  key={post.slug}
                  className={`animate-stagger-${index + 1}`}
                >
                  <PostCard post={post} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Latest Posts Section */}
        {latestPosts.length > 0 && (
          <section className="mx-auto max-w-reading px-6 py-16">
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Latest Posts
              </h2>
              <Link
                href="/blog"
                className="font-body font-medium text-burnt-sienna hover:underline flex items-center gap-1 group"
              >
                View All
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Empty State */}
        {latestPosts.length === 0 && (
          <section className="mx-auto max-w-reading px-6 py-16 text-center">
            <p className="text-slate-mid font-body text-lg">
              No posts yet. Check back soon!
            </p>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
