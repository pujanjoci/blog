export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-50 py-12">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <p className="text-sm text-stone-500">
          © {new Date().getFullYear()} Personal Blog. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
          >
            Twitter
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
