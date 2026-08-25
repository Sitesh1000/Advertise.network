import Link from "next/link";
import Image from "next/image";

export type CreatorCardData = {
  handle: string;
  name: string;
  tag: string;
  location: string;
  followers: string;
  er: string;
  fit: number;
  verified?: boolean;
  image?: string;
};

const FALLBACK_IMAGES = [
  "/images/home/photo-1544005313-94ddf0286df2.jpg",
  "/images/home/photo-1507003211169-0a1dd7228f2d.jpg",
  "/images/home/photo-1531123897727-8f129e1688ce.jpg",
  "/images/home/photo-1500648767791-00dcc994a43e.jpg",
  "/images/home/photo-1451187580459-43490279c0fa.jpg",
  "/images/home/photo-1611926653458-09294b3142bf.jpg",
  "/images/home/photo-1492724441997-5dc865305da7.jpg",
];

function pickImage(handle: string) {
  let hash = 0;
  for (let i = 0; i < handle.length; i++) hash = (hash * 31 + handle.charCodeAt(i)) >>> 0;
  return FALLBACK_IMAGES[hash % FALLBACK_IMAGES.length];
}

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const VerifiedBadge = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 1.8l2.6 2.3 3.4-.5.6 3.4 2.8 2-1.5 3.1L21.4 15l-2.8 2-.6 3.4-3.4-.5L12 22.2 9.4 19.9l-3.4.5-.6-3.4-2.8-2 1.5-3.1L2.6 8.1l2.8-2 .6-3.4 3.4.5L12 1.8z"
    />
    <path
      d="M8.2 12.2l2.8 2.8 5-5"
      fill="none"
      stroke="white"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function CreatorCard({ c }: { c: CreatorCardData }) {
  const image = c.image ?? pickImage(c.handle);
  return (
    <Link
      href={`/creator/${c.handle}`}
      className="card card-hover overflow-hidden group block"
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <Image
          src={image}
          alt={c.name}
          fill
          sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        <span className="absolute top-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur border border-white text-ink shadow-card">
          <InstagramIcon className="h-4 w-4" />
        </span>
        <div className="absolute bottom-3 left-3 right-3 text-white flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold flex items-center gap-1.5">
              <span className="truncate">{c.name}</span>
              {c.verified && (
                <VerifiedBadge className="h-5 w-5 text-success shrink-0 drop-shadow" />
              )}
            </div>
            <div className="text-xs opacity-80 truncate">@{c.handle}</div>
          </div>
          <span className="chip !bg-white/90 backdrop-blur text-ink shrink-0">
            {c.fit}% fit
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between text-xs text-ink/70">
          <span className="truncate">{c.tag}</span>
          <span className="font-semibold text-ink shrink-0">{c.followers}</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
          {[
            ["ER", c.er],
            ["Fit", `${c.fit}%`],
            ["Reach", c.followers],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-surface-soft py-2">
              <div className="font-semibold text-ink">{v}</div>
              <div className="text-ink/50 uppercase tracking-widest text-[9px] mt-0.5">
                {k}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
