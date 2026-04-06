import { Button } from './Button';

export function Hero() {
  return (
    <section className="relative pt-40 md:pt-48 pb-20 md:pb-32 overflow-hidden bg-surface">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-8 items-center">
        {/* Left Content - Asymmetrical offset */}
        <div className="max-w-2xl relative z-20 xl:pr-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-tertiary/10 text-tertiary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">New</span>
            <span className="text-primary font-bold uppercase tracking-wider text-sm font-display">The Digital Curator</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-[5rem] font-extrabold text-on-surface leading-[1.05] mb-8 tracking-tight">
            Precision & Clarity.
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant font-body mb-10 text-balance leading-relaxed">
            Move beyond standard templates. Create a high-end, editorial-grade digital experience with components designed to breathe and inspire trust.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="text-lg px-8 py-4">Start Curating</Button>
            <Button variant="secondary" className="text-lg px-8 py-4">View Gallery</Button>
          </div>
        </div>

        {/* Right Content - Glass UI offset */}
        <div className="relative lg:translate-x-8 xl:translate-x-16 translate-y-4 lg:translate-y-12 z-10 w-full aspect-square md:aspect-[4/3] rounded-[2rem] bg-surface-container-low p-2">
          {/* Mockup Container */}
          <div className="w-full h-full bg-surface-container-lowest rounded-[1.75rem] shadow-[0_40px_80px_-20px_rgba(25,28,29,0.08)] relative overflow-hidden flex flex-col border border-outline-variant/15">
            {/* Mock Header */}
            <div className="bg-surface/80 backdrop-blur-md border-b border-surface-container h-16 flex items-center px-6 gap-2">
              <div className="w-3 h-3 rounded-full bg-outline-variant" />
              <div className="w-3 h-3 rounded-full bg-outline-variant" />
              <div className="w-3 h-3 rounded-full bg-outline-variant" />
            </div>
            {/* Mock Body */}
            <div className="p-6 md:p-8 flex gap-6 h-full bg-surface-container-lowest">
              <div className="w-48 xl:w-64 bg-surface-container-low rounded-2xl hidden md:block"></div>
              <div className="flex-1 space-y-6">
                <div className="h-40 xl:h-48 bg-gradient-to-br from-primary-fixed to-primary-dim rounded-2xl relative overflow-hidden">
                  {/* Decorative element inside mockup primary area */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="h-32 bg-surface-container-low rounded-2xl"></div>
                  <div className="h-32 bg-surface-container-low rounded-2xl"></div>
                </div>
              </div>
            </div>
            
            {/* Interactive Glass Element */}
            <div className="hidden md:block absolute -left-8 bottom-12 bg-surface-bright/60 backdrop-blur-xl border border-outline-variant/20 rounded-2xl p-6 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] z-20 w-72">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-container shrink-0 flex items-center justify-center text-on-primary-container font-display font-bold">10x</div>
                <div>
                  <div className="h-4 w-28 bg-on-surface rounded-full mb-2"></div>
                  <div className="h-3 w-16 bg-outline-variant rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
