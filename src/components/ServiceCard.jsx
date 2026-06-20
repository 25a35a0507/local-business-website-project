import { motion } from 'framer-motion'

export default function ServiceCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}}
      transition={{duration:0.5, delay}}
      className="card p-7 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-brand-bg flex items-center justify-center mx-auto text-brand-primary">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-stone-900">{title}</h3>
      <p className="mt-2 text-sm text-stone-600 leading-relaxed">{description}</p>
    </motion.div>
  )
}
