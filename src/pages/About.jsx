import { motion } from 'framer-motion'
import { Target, Eye, Heart } from 'lucide-react'

const team = [
  { name: 'Elena Park', role: 'Head Roaster', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80' },
  { name: 'Marcus Webb', role: 'Lead Barista', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
  { name: 'Sofia Rivera', role: 'Pastry Chef', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80' },
  { name: 'James Kato', role: 'Owner', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
]

const timeline = [
  { year: '2018', title: 'A pop-up was born', text: 'James started a weekend coffee cart at the local farmers market.' },
  { year: '2020', title: 'First storefront', text: 'We opened a 12-seat café on Roast Lane.' },
  { year: '2022', title: 'In-house roasting', text: 'A custom Probat roaster joined the family.' },
  { year: '2024', title: '50,000+ cups poured', text: 'And a community that feels like one big table.' },
]

export default function About() {
  return (
    <div className="container-app py-16 md:py-24">
      <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} className="max-w-3xl">
        <span className="text-brand-accent text-xs font-semibold uppercase tracking-[0.2em]">Our Story</span>
        <h1 className="mt-2 text-4xl md:text-5xl font-bold text-stone-900">From a weekend pop-up to your daily ritual.</h1>
        <p className="mt-5 text-stone-600 text-lg leading-relaxed">
          Urban Brew started with a simple idea: serve coffee the way it deserves to be served — patiently, beautifully, and with people you actually want to see in the morning.
        </p>
      </motion.div>

      <div className="mt-16 grid md:grid-cols-3 gap-6">
        {[
          { icon: Target, title: 'Mission', text: 'Make excellent coffee feel like home for everyone who walks in.' },
          { icon: Eye, title: 'Vision', text: 'To be the favorite third place in every neighborhood we open in.' },
          { icon: Heart, title: 'Values', text: 'Craft, hospitality, sustainability, and kindness — in every cup.' },
        ].map((v, i) => (
          <motion.div key={v.title} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.1}}
            className="card p-7">
            <v.icon className="w-7 h-7 text-brand-accent" />
            <h3 className="mt-3 text-xl font-semibold">{v.title}</h3>
            <p className="mt-2 text-stone-600">{v.text}</p>
          </motion.div>
        ))}
      </div>

      <section className="mt-24">
        <h2 className="text-3xl font-bold text-stone-900">Our journey</h2>
        <div className="mt-10 relative border-l-2 border-brand-secondary/40 ml-3 space-y-10">
          {timeline.map((t, i) => (
            <motion.div key={t.year} initial={{opacity:0, x:-20}} whileInView={{opacity:1, x:0}} viewport={{once:true}} transition={{delay: i*0.1}} className="pl-8 relative">
              <span className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-brand-accent ring-4 ring-brand-bg" />
              <div className="text-brand-primary font-semibold">{t.year}</div>
              <h3 className="text-xl font-semibold text-stone-900">{t.title}</h3>
              <p className="text-stone-600">{t.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <h2 className="text-3xl font-bold text-stone-900">Meet the team</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div key={m.name} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.08}}
              className="card text-center">
              <img src={m.img} alt={m.name} className="w-full h-56 object-cover" />
              <div className="p-5">
                <div className="font-semibold text-stone-900">{m.name}</div>
                <div className="text-sm text-stone-500">{m.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
