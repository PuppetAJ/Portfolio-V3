const ITEMS = ['React', 'Node', 'Express', 'PostgreSQL', 'Figma', 'Kubernetes'];

export default function HeroStackMarquee() {
  const slides = [...ITEMS, ...ITEMS];

  return (
    <div className="site-hero__stack-marquee" aria-hidden="true">
      <div className="site-hero__stack-marquee-track">
        {slides.map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="site-hero__stack-marquee-item"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
