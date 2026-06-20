import { useState } from 'react'
import { gallery, galleryCategories } from '../data/gallery.js'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [active, setActive] = useState(null)
  const items = cat === 'All' ? gallery : gallery.filter(g => g.category === cat)

  return (
    <div className="container-app py-16 md:py-24">
      <div className="max-w-3xl">
        <span className="text-brand-accent text-xs font-semibold uppercase tracking-[0.2em]">Gallery</span>
        <h1 className="mt-2 text-4xl md:text-5xl font-bold text-stone-900">Moments in the cafe.</h1>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {galleryCategories.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat===c ? 'bg-brand-primary text-white' : 'bg-white text-stone-700 border border-stone-200 hover:border-brand-primary'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((g, i) => (
          <motion.button key={g.id} layout initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} transition={{delay: i*0.04}}
            onClick={() => setActive(g)} className="group relative overflow-hidden rounded-2xl shadow-soft">
            <img src={g.src} alt={g.category} className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700" />
            <span className="absolute bottom-3 left-3 bg-white/90 text-stone-800 text-xs font-semibold px-3 py-1 rounded-full">{g.category}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur flex items-center justify-center p-4">
            <motion.img initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}}
              src={active.src} alt="" className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-2xl" />
            <button className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close">
              <X />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
