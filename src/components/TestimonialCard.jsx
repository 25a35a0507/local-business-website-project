import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

export default function TestimonialCard({ name, role, quote, rating = 5, delay = 0 }) {
  return (
    <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}}
      transition={{duration:0.5, delay}} className="card p-7">
      <div className="flex gap-1 text-brand-accent">
        {Array.from({length: rating}).map((_,i) => <Star key={i} className="w-4 h-4 fill-current" />)}
      </div>
      <p className="mt-4 text-stone-700 italic">"{quote}"</p>
      <div className="mt-5 pt-5 border-t border-stone-100">
        <div className="font-semibold text-stone-900">{name}</div>
        <div className="text-sm text-stone-500">{role}</div>
      </div>
    </motion.div>
  )
}
