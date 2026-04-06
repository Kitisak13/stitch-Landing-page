import { Button } from './Button';

export function Header() {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 w-full">
      <nav className="w-full max-w-6xl bg-surface-container-lowest/80 backdrop-blur-xl rounded-xl border border-outline/10 text-on-surface px-6 py-4 flex items-center justify-between shadow-[0_10px_30px_rgba(25,28,29,0.03)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-container" />
          <span className="font-display font-bold text-xl tracking-tight">OneStartup</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-on-surface-variant">
          <a href="#features" className="hover:text-primary transition-colors">Platform</a>
          <a href="#solutions" className="hover:text-primary transition-colors">Solutions</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">Log In</a>
          <Button>Get Started</Button>
        </div>
      </nav>
    </div>
  );
}
