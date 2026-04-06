export function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/15 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="col-span-1 md:col-span-1 flex flex-col items-start xl:pr-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-primary-container" />
              <span className="font-display font-bold text-xl tracking-tight text-on-surface">OneStartup</span>
            </div>
            <p className="text-on-surface-variant font-body text-sm leading-relaxed mb-6">
              The digital curator for your next big idea. Precision, clarity, and intentional design.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-on-surface uppercase tracking-wider text-sm mb-2">Platform</h4>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Features</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Integrations</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Pricing</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Changelog</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-on-surface uppercase tracking-wider text-sm mb-2">Company</h4>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">About Us</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Careers</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Blog</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Contact</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-on-surface uppercase tracking-wider text-sm mb-2">Subscribe</h4>
            <div className="relative mt-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-surface-container-low text-on-surface placeholder-on-surface-variant/50 rounded-xl px-4 py-3 border border-transparent focus:bg-surface-container-lowest focus:border-primary focus:outline-none transition-colors"
              />
              <button className="absolute right-2 top-1.5 bg-on-surface text-surface px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-primary transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-outline-variant/10 text-on-surface-variant text-sm font-medium">
          <p>© {new Date().getFullYear()} OneStartup Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
