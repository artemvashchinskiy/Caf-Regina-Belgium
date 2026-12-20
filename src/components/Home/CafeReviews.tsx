import { useState } from "react";

type Review = {
  id: number;
  category: string;
  title: string;
  text: string;
  author: string;
  date: string;
};

const reviews: Review[] = [
  {
    id: 1,
    category: "THE COFFEE",
    title: "A very serious coffee situation.",
    text: "Came for one coffee. Stayed for three. I regret nothing. My only complaint is that my coffee cup eventually became empty.",
    author: "Alex M.",
    date: "December 2026",
  },
  {
    id: 2,
    category: "THE ATMOSPHERE",
    title: "My new favourite place.",
    text: "Lovely atmosphere, warm welcome and excellent coffee. Even my Monday mood improved. That is quite an achievement.",
    author: "Sophie R.",
    date: "November 2026",
  },
  {
    id: 3,
    category: "THE EXPERIENCE",
    title: "Time well spent.",
    text: "A perfect place to slow down, enjoy something delicious and forget about the endless to-do list for a while.",
    author: "Daniel K.",
    date: "November 2026",
  },
  {
    id: 4,
    category: "THE HOSPITALITY",
    title: "Coffee with a smile.",
    text: "Friendly people, a cosy atmosphere and coffee that makes you reconsider going back to work.",
    author: "Emma T.",
    date: "October 2026",
  },
  {
    id: 5,
    category: "THE COFFEE",
    title: "One more, please.",
    text: "I told myself just one cup. The second one was a strategic decision. The third was inevitable.",
    author: "Michael B.",
    date: "October 2026",
  },
  {
    id: 6,
    category: "THE LITTLE THINGS",
    title: "A little daily luxury.",
    text: "Sometimes happiness is simply a good cup of coffee, a comfortable chair and absolutely nowhere to rush.",
    author: "Laura P.",
    date: "September 2026",
  },
];

type RatingCardProps = {
  platform: string;
  rating: string;
  count: string;
  url: string;
};

function RatingCard({ platform, rating, count, url }: RatingCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col justify-between border border-cafe-gold/25 bg-cafe-panel p-6 transition-all duration-300 hover:border-cafe-gold"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-cafe text-2xl text-cafe-cream">
          {platform}
        </span>

        <span className="text-sm tracking-widest text-cafe-gold">
          ★★★★★
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-3">
        <span className="font-cafe text-4xl text-cafe-cream">
          {rating}
        </span>
        <span className="text-xs text-cafe-muted">{count}</span>
      </div>
    </a>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex min-h-[270px] w-[290px] shrink-0 flex-col border border-cafe-gold/20 bg-cafe-panel p-6 sm:w-[340px]">
      <div className="mb-6 text-sm tracking-[0.2em] text-cafe-gold">
        ★★★★★
      </div>

      <span className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-cafe-gold">
        {review.category}
      </span>

      <h3 className="mb-3 font-cafe text-2xl font-normal leading-tight text-cafe-cream">
        {review.title}
      </h3>

      <p className="text-sm leading-7 text-cafe-muted">
        {review.text}
      </p>

      <div className="mt-auto flex items-center gap-2 pt-6 text-xs text-cafe-gold">
        <span className="h-px w-5 bg-cafe-gold" />
        <span>{review.author}</span>
        <span className="text-cafe-muted">· {review.date}</span>
      </div>
    </article>
  );
}

export default function CafeReviews() {
  const [isPaused, setIsPaused] = useState(false);

  const marqueeReviews = [...reviews, ...reviews];

  return (
    <section className="overflow-hidden bg-black py-20 text-cafe-cream md:py-28">

      {/* Heading */}
      <div className="mx-auto mb-12 w-[calc(100%-40px)] max-w-6xl md:mb-16">
        <div className="mb-6 text-[10px] font-semibold tracking-[0.25em] text-cafe-gold">
          A LITTLE LOVE FROM OUR GUESTS
        </div>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="font-cafe text-[clamp(3rem,8vw,6rem)] font-normal leading-[0.95] tracking-tight">
            What people
            <br />
            <span className="italic text-cafe-gold">say about us.</span>
          </h2>

          <p className="max-w-sm text-sm leading-8 text-cafe-muted">
            Every visit has a story. Every cup has a moment.
            We're here for good coffee, good company and
            the little things that make a day better.
          </p>
        </div>
      </div>

      {/* Ratings */}
      <div className="mx-auto mb-20 grid w-[calc(100%-40px)] max-w-6xl gap-4 md:grid-cols-2">
        <RatingCard
          platform="Google"
          rating="4.8"
          count="120 reviews"
          url="#"
        />

        <RatingCard
          platform="Tripadvisor"
          rating="4.7"
          count="85 reviews"
          url="#"
        />
      </div>

      {/* Review carousel heading */}
      <div className="mx-auto mb-8 flex w-[calc(100%-40px)] max-w-6xl items-end justify-between gap-4">
        <div>
          <div className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-cafe-gold">
            THE GUESTBOOK
          </div>

          <h3 className="font-cafe text-3xl font-normal md:text-4xl">
            Words that make us smile.
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          className="shrink-0 border border-cafe-gold/30 px-4 py-2 text-xs text-cafe-cream transition-colors hover:border-cafe-gold hover:text-cafe-gold"
        >
          {isPaused ? "▶ Play" : "Ⅱ Pause"}
        </button>
      </div>

      {/* Animated reviews */}
      <div
        className="group w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="flex w-max gap-4 motion-safe:animate-[cafe-marquee_55s_linear_infinite] motion-reduce:animate-none"
          style={{
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {marqueeReviews.map((review, index) => (
            <ReviewCard
              key={`${review.id}-${index}`}
              review={review}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mx-auto mt-12 flex w-[calc(100%-40px)] max-w-6xl flex-col justify-between gap-3 border-t border-cafe-gold/20 pt-6 text-[9px] tracking-[0.18em] text-cafe-muted sm:flex-row">
        <span>CAFÉ REGINA</span>
        <span>GOOD COFFEE. GOOD COMPANY. GOOD MOMENTS.</span>
      </div>

      {/* Tailwind custom animation */}
      <style>{`
        @keyframes cafe-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}