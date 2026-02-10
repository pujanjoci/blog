import { Mail, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About',
  description: 'Learn more about me, my work, and my interests.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="mx-auto max-w-reading px-6 py-16 md:py-24">
          {/* Page Header */}
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-8">
            About Me
          </h1>

          {/* Bio Section */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-slate-mid leading-relaxed">
              Hi! I&apos;m a web developer and designer passionate about creating beautiful, 
              functional digital experiences. I write about what I learn, build, and discover 
              in the ever-evolving world of web development.
            </p>

            <p className="text-slate-mid leading-relaxed">
              My interests span modern JavaScript frameworks, creative coding, design systems, 
              and the intersection of technology and art. When I&apos;m not coding, you&apos;ll find me 
              exploring new design trends, experimenting with animations, or contributing to 
              open-source projects.
            </p>

            <p className="text-slate-mid leading-relaxed">
              This blog is my digital garden—a place where I cultivate ideas, document my 
              learning journey, and share insights that might help others along the way.
            </p>
          </div>

          {/* Skills Section */}
          <section className="mb-16">
            <h2 className="font-display text-3xl font-bold mb-6">
              Skills & Technologies
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display text-xl font-bold mb-4">Frontend</h3>
                <ul className="space-y-2 text-slate-mid">
                  <li>• React, Next.js, TypeScript</li>
                  <li>• Tailwind CSS, CSS-in-JS</li>
                  <li>• Web Animations, SVG</li>
                  <li>• Responsive Design, Accessibility</li>
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold mb-4">Tools & Practices</h3>
                <ul className="space-y-2 text-slate-mid">
                  <li>• Git, GitHub Actions</li>
                  <li>• Figma, Adobe Creative Suite</li>
                  <li>• Performance Optimization</li>
                  <li>• SEO, Web Vitals</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="bg-gray-50 p-8 md:p-12 rounded-lg border border-gray-200">
            <h2 className="font-display text-3xl font-bold mb-6">
              Let&apos;s Connect
            </h2>
            <p className="text-slate-mid mb-6">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities 
              to be part of your vision. Feel free to reach out!
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-charcoal">
                <Mail className="h-5 w-5 text-burnt-sienna" />
                <a 
                  href="mailto:your.email@example.com"
                  className="font-body hover:text-burnt-sienna transition-colors"
                >
                  your.email@example.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-charcoal">
                <MapPin className="h-5 w-5 text-burnt-sienna" />
                <span className="font-body">Your City, Country</span>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
