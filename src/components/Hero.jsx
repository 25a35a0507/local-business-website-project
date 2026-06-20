import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Coffee } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1920&q=80)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-stone-900/85 via-stone-900/60 to-stone-900/30" />
      <div className="relative container-app py-32 md:py-44 text-white">
        <motion.div initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:0.7}} className="max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs uppercase tracking-widest">
            <Coffee className="w-3.5 h-3.5 text-brand-accent" /> Artisan Coffee House
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-tight">
            Fresh Coffee,<br /><span className="text-brand-accent">Fresh Ideas.</span>
          </h1>
          <p className="mt-5 text-lg text-stone-200 max-w-xl">
            Small-batch roasted beans, handcrafted pastries, and a warm corner of the city that feels like home.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/menu" className="btn-accent">View Menu <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/contact" className="btn-outline !text-white !border-white hover:!bg-white hover:!text-stone-900">Book a Table</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
