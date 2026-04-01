export function Footer() {
  return (
    <footer className="py-8 px-6 border-t-2 border-black bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-black uppercase tracking-wide text-sm">
          © [Year] [Your Name]. All rights reserved.
        </p>
        
        <div className="flex gap-8">
          <a href="#" className="text-black hover:opacity-60 transition-opacity uppercase tracking-wide text-sm">
            Email
          </a>
          <a href="#" className="text-black hover:opacity-60 transition-opacity uppercase tracking-wide text-sm">
            LinkedIn
          </a>
          <a href="#" className="text-black hover:opacity-60 transition-opacity uppercase tracking-wide text-sm">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}