import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'The Classic Knot Bag',
    price: '$120',
    image: '/product_1.png',
  },
  {
    id: 2,
    name: 'Minimalist Amigurumi Companion',
    price: '$65',
    image: '/product_2.png',
  },
  {
    id: 3,
    name: 'Chunky Winter Wrap Scarf',
    price: '$95',
    image: '/product_3.png',
  }
];

export default function ProductGrid() {
  return (
    <section id="collections" className="py-32 px-6 bg-[#FAFAFA] text-deep-black w-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-rosy-pink text-sm uppercase tracking-[0.2em] font-medium mb-4 block">New Arrivals</span>
            <h2 className="text-4xl md:text-5xl font-serif tracking-tight">Curated Collection</h2>
          </div>
          <a href="#shop" className="group flex items-center gap-2 text-sm uppercase tracking-widest font-medium mt-6 md:mt-0 pb-1 border-b border-deep-black/30 hover:border-deep-black transition-colors">
            View All <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden bg-white/50 aspect-[4/5] mb-6 rounded-sm shadow-sm hover:shadow-md transition-shadow duration-500">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                {/* Minimalist Add to Cart Hover Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] z-10">
                  <button className="w-full bg-deep-black/90 backdrop-blur-sm text-soft-cream py-4 text-xs font-semibold tracking-widest uppercase hover:bg-warm-gold hover:text-white transition-all duration-300">
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start pt-2">
                <h3 className="font-serif text-lg leading-snug max-w-[70%]">{product.name}</h3>
                <span className="font-light tracking-wide text-sm mt-1">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
