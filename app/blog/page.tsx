import { getAllPosts, getAllTags } from '@/lib/posts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogList from '@/components/BlogList';

export const metadata = {
  title: 'Blog | Personal Blog',
  description: 'Insights, tutorials, and thoughts on web development, design, and technology.',
};

export default function BlogPage() {
  const allPosts = getAllPosts();
  const allTags = getAllTags();

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Page Header */}
        <section className="mx-auto max-w-reading px-6 py-16 md:py-24">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
            Blog
          </h1>
          <p className="font-body text-xl text-slate-mid max-w-2xl">
            Insights, tutorials, and thoughts on web development, design, and technology.
          </p>
        </section>

        <BlogList posts={allPosts} tags={allTags} />
      </main>
      <Footer />
    </>
  );
}
