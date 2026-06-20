import Hero from '../components/Hero.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import PricingCard from '../components/PricingCard.jsx'
import { Coffee, Leaf, Award, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { menu } from '../data/menu.js'

export default function Home() {
  const featured = menu.slice(0, 4)
  return (
    <>
      <Hero />

      <section className="container-app py-20">
        <SectionTitle eyebrow="Why Choose Us" title="Crafted with care, served with soul" />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard icon={Coffee} title="Small-batch Roasts" description="Beans roasted in-house every week for peak freshness." delay={0} />
          <ServiceCard icon={Leaf} title="Ethically Sourced" description="Direct-trade partnerships with farms we visit yearly." delay={0.1} />
          <ServiceCard icon={Award} title="Award-winning Baristas" description="A team trained in specialty extraction and latte art." delay={0.2} />
          <ServiceCard icon={Clock} title="Open Early & Late" description="Whether dawn or dusk, we're brewing for you." delay={0.3} />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-app">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Featured" title="Today's most loved" />
            <Link to="/menu" className="text-brand-primary font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">See full menu <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(item => <PricingCard key={item.id} {...item} />)}
          </div>
        </div>
      </section>

      <section className="container-app py-20">
        <SectionTitle eyebrow="Testimonials" title="What our guests say" />
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <TestimonialCard name="Maya Chen" role="Freelance designer" quote="My second office. The flat white is unreal." />
          <TestimonialCard name="Daniel Reyes" role="Software engineer" quote="Friendliest baristas in the city. Fast Wi-Fi too." delay={0.1} />
          <TestimonialCard name="Priya Shah" role="Author" quote="I wrote half my novel in their corner booth." delay={0.2} />
        </div>
      </section>

      <section className="container-app pb-24">
        <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}}
          className="rounded-3xl bg-brand-primary text-white p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold">Come in, stay awhile.</h3>
            <p className="mt-2 text-stone-200">Reserve your favorite seat, book the back room, or just drop by.</p>
          </div>
          <Link to="/contact" className="btn-accent">Get in Touch <ArrowRight className="w-4 h-4" /></Link>
        </motion.div>
      </section>
    </>
  )
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="max-w-2xl">
      <span className="text-brand-accent text-xs font-semibold uppercase tracking-[0.2em]">{eyebrow}</span>
      <h2 className="mt-2 text-3xl md:text-4xl font-bold text-stone-900">{title}</h2>
    </div>
  )
}
