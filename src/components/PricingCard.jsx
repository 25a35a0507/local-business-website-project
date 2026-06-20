import { motion } from 'framer-motion'

export default function PricingCard({ name, price, description, image, tag }) {
  return (
    <motion.div initial={{opacity:0, scale:0.95}} whileInView={{opacity:1, scale:1}} viewport={{once:true}} transition={{duration:0.4}}
      className="card group">
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        {tag && <span className="absolute top-3 left-3 bg-brand-accent text-stone-900 text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>}
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between">
          <h3 className="font-semibold text-stone-900 text-lg">{name}</h3>
          <span className="text-brand-primary font-bold">${price.toFixed(2)}</span>
        </div>
        <p className="mt-2 text-sm text-stone-600">{description}</p>
      </div>
    </motion.div>
  )
}
