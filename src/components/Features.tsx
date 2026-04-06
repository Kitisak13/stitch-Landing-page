export function Features() {
  const features = [
    {
      title: "Tonal Sophistication",
      description: "Our palette is rooted in a vibrant primary blue, with impact controlled through sophisticated neutral anchoring and dynamic layering.",
      icon: "🎨"
    },
    {
      title: "Editorial Authority",
      description: "A dual-font system balancing technical precision with approachable modernism. High contrast in scale creates a magazine-style reading layout.",
      icon: "🖋️"
    },
    {
      title: "Atmospheric Layering",
      description: "Forget drop shadows that look like 'fuzz'. We use physics-based layering to achieve depth without creating heavy containment walls.",
      icon: "🌫️"
    }
  ];

  return (
    <section id="features" className="py-24 md:py-32 bg-surface-container transition-colors duration-1000">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface mb-6">
            The Rules of the Gallery
          </h2>
          <p className="text-xl text-on-surface-variant font-body text-balance mx-auto">
            Boundaries are felt through tone, not seen through lines. Discover the principles that make this interface breathe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="bg-surface-container-lowest rounded-[1.5rem] overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_40px_-5px_rgba(25,28,29,0.06)]"
            >
              {/* Card Header Area */}
              <div className="p-8 pb-10 flex-1">
                <div className="w-14 h-14 bg-surface-container-low rounded-2xl flex items-center justify-center text-2xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-display text-2xl font-bold text-on-surface mb-4">
                  {feature.title}
                </h3>
                <p className="font-body text-on-surface-variant text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
              
              {/* Card Footer Area (shift to surface_container_low at the bottom) */}
              <div className="h-24 bg-surface-container-low p-8 flex items-center justify-end">
                <span className="text-primary font-medium flex items-center gap-2 group cursor-pointer font-body">
                  Learn more 
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
