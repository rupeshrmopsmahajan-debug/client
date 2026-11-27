import { motion } from 'motion/react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    handle: 'Product Designer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: '/home/ParallaxSection-2.jpeg',
  },
  {
    name: 'David Chen',
    handle: 'Frontend Developer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/5e/5e2959ec60419c0dd90c7c1d6fe2b50a6334b5495d180131742fef8c8cb7643a.jpg',
  },
  {
    name: 'Maria Santos',
    handle: 'Creative Director',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/cf/cf87875707a408c5a445fb287cb40c8121b468996f931f864892253eeebcc4e6.jpg',
  },
  {
    name: 'James Anderson',
    handle: 'Full Stack Engineer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/6c/6c800a5869718c11e3e0ffd4465b52c996b0e96e9dbfcb8c379fa1f34fa5d9d2.jpg',
  },
  {
    name: 'Priya Sharma',
    handle: 'UI/UX Designer',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/95/95c08556a36889c260285b5b464643aa0f5ee6e77b741834d4202d823213b6b2.jpg',
  },
  {
    name: 'Alex Turner',
    handle: 'Tech Lead',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/0a/0a4f9dc6307f3ff1e1e77f5d08e5194239e64f808c54ec8c406b53cf9833cbaa.jpg',
  },
  {
    name: 'Emma Williams',
    handle: 'Startup Founder',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/e1/e1dd5aa9669d0b229fc3827746852fb3c9c765d3ef5f7e9b432aec4d4f454cb2.jpg',
  },
  {
    name: 'Ryan Martinez',
    handle: 'Software Architect',
    description: 'The attention to detail is incredible. Every interaction feels polished and intentional.',
    image: 'https://cdn.21st.dev/assets/mirror/5b/5b76c36638841a20cf6880b7183962127f909bd6d612a682f8b11e4049b68add.jpg',
  },
];

function TestimonialCard({ item }) {
  return (
    <article className="border-border hover:bg-primary/5 flex w-70 shrink-0 cursor-pointer justify-between gap-2 rounded-xl p-6 transition-all duration-500 ease-out sm:w-90">
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="border-border h-10 w-10 shrink-0 rounded-full border object-cover"
      />
      <div>
        <div className="flex items-center gap-6">
          <p className="text-foreground text-md truncate font-semibold">{item.name}</p>
          <p className="text-muted truncate text-xs">{item.handle}</p>
        </div>
        <p className="text-foreground/90 text-sm leading-relaxed sm:text-base">{item.description}</p>
      </div>
    </article>
  );
}

function MarqueeRow({ items, direction = 'left', duration = 40 }) {
  const loopItems = [...items, ...items];
  const animationName = direction === 'right' ? 'testimonial-right' : 'testimonial-left';

  return (
    <div
      className="group/row relative w-full overflow-hidden py-2"
      style={{
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <style>{`
        @keyframes testimonial-left {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes testimonial-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>

      <div
        className="flex w-max gap-5 group-hover/row:[animation-play-state:paused]"
        style={{
          animation: `${animationName} ${duration}s linear infinite`,
        }}
      >
        {loopItems.map((item, idx) => (
          <TestimonialCard key={`${direction}-${item.name}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function Section9() {
  const midpoint = Math.ceil(testimonials.length / 2);
  const rowOneItems = testimonials.slice(0, midpoint);
  const rowTwoItems = testimonials.slice(midpoint);

  return (
    <section className="bg-background relative w-full overflow-hidden py-12">
      <div className="relative z-10 flex w-full flex-col items-center">
        <div className="content-container flex flex-col items-center gap-4 pb-8 text-center md:pb-12">
          <h2 className="heading-lg md:heading-xl text-foreground max-w-4xl">Trusted by developers</h2>
          <p className="text-muted subtitle max-w-2xl px-4">
            See what developers and designers are saying about their experience building with our components.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex w-full flex-col"
        >
          <MarqueeRow items={rowOneItems} direction="left" duration={42} />
          <MarqueeRow items={rowTwoItems} direction="right" duration={46} />
        </motion.div>
      </div>
    </section>
  );
}
