'use client';

const STACK_ITEMS = [
  { name: "React.js", dot: "bg-sky-400" },
  { name: "Next.js", dot: "bg-white" },
  { name: "Node.js", dot: "bg-green-500" },
  { name: "Express.js", dot: "bg-zinc-300" },
  { name: "MongoDB", dot: "bg-emerald-500" },
  { name: "JavaScript", dot: "bg-yellow-400" },
  { name: "TypeScript", dot: "bg-blue-500" },
  { name: "Tailwind CSS", dot: "bg-cyan-400" },
  { name: "Three.js", dot: "bg-indigo-400" },
  { name: "GSAP", dot: "bg-lime-400" },
  { name: "REST APIs", dot: "bg-sky-300" },
  { name: "JWT Auth", dot: "bg-purple-400" },
  { name: "Git & GitHub", dot: "bg-orange-500" },
  { name: "Linux VPS", dot: "bg-amber-400" },
  { name: "Payment Gateways", dot: "bg-emerald-400" },
  { name: "Cloudify", dot: "bg-indigo-300" },
];

export default function TechMarquee() {
  const track = [...STACK_ITEMS, ...STACK_ITEMS];
  return (
    <div className="w-full py-5 my-4 overflow-hidden relative select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#010103] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#010103] to-transparent"
      />
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {track.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="mx-2 flex items-center gap-2.5 px-4 py-2 rounded-full border border-black-300 bg-black-200/80 text-xs sm:text-sm font-medium text-white-700 hover:border-indigo-500/50 hover:text-white transition-colors shrink-0"
          >
            <span className={`w-2 h-2 rounded-full ${item.dot}`} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
