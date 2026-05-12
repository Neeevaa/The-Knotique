import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const categories = [
  { id: 1, title: 'Amigurumi', image: '/bg4.jpg' },
  { id: 2, title: 'Bags & Totes', image: '/bg5.jpg' },
  { id: 3, title: 'Wearables', image: '/bg1.png' },
  { id: 4, title: 'Home Decor', image: '/bg2.png' },
];

export default function HorizontalCategories() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-soft-cream">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-16 px-16">
          {categories.map((cat) => (
            <motion.div 
              key={cat.id} 
              className="group relative h-[400px] w-[300px] md:h-[600px] md:w-[450px] overflow-hidden rounded-[2rem] cursor-pointer shrink-0 shadow-xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                onError={(e) => {
                   const img = e.target as HTMLImageElement;
                   img.src = img.src.endsWith('.jpg') ? img.src.replace('.jpg', '.png') : img.src.replace('.png', '.jpg');
                }}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <h3 className="absolute bottom-10 left-10 text-4xl font-serif text-soft-cream opacity-90 group-hover:opacity-100 transition-opacity">
                {cat.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
