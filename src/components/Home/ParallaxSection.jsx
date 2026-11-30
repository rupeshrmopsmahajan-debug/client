export default function ParallaxSection() {
  return (
    <section
      className="relative z-0 h-[50vh] w-full overflow-hidden md:h-[70vh]"
      style={{ clipPath: 'inset(0 0 0 0)' }}
    >
      <div className="pointer-events-none fixed inset-0 z-0">
        <img src="/home/daniel-romero-Zq07dSZBTqg-unsplash.jpg" alt="banner" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-black/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.25)_100%)]" />
        <div className="bg-background/20 absolute inset-0 mix-blend-multiply" aria-hidden="true" />
      </div>
    </section>
  );
}
