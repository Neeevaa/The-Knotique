import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const reviews = [
  { id: 1, text: "The most beautiful crochet pieces I've ever owned. The attention to detail is unmatched.", author: "Eleanor V." },
  { id: 2, text: "I bought a chunky scarf and it feels like a warm hug. Absolutely stunning craftsmanship.", author: "Sophia M." },
  { id: 3, text: "Their amigurumi plushies are so adorable and well-made. A perfect gift for anyone.", author: "Liam T." },
];

export default function StackingReviews() {
  return (
    <section className="relative w-full bg-deep-black pb-40 pt-20 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-serif text-soft-cream mb-20 tracking-tighter">Loved by Makers</h2>
        <div className="w-full relative">
          {reviews.map((review, i) => (
            <Card key={review.id} review={review} index={i} total={reviews.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ review, index, total }: any) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"]
  });
  
  // The cards stick and stack scaling down slightly based on their index
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - index) * 0.05]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 1 - (total - index) * 0.2]);

  return (
    <motion.div 
      ref={ref}
      style={{ scale, opacity, top: `${index * 30}px` }}
      className="sticky w-full min-h-[40vh] mb-8 bg-soft-cream rounded-[2rem] p-12 md:p-20 flex flex-col justify-center shadow-2xl origin-top border border-deep-black/5"
    >
      <p className="text-2xl md:text-4xl font-serif text-deep-black leading-snug mb-10">"{review.text}"</p>
      <span className="text-sm font-semibold tracking-widest uppercase text-rosy-pink">{review.author}</span>
    </motion.div>
  );
}
