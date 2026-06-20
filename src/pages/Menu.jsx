import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { menu, categories } from '../data/menu.js'
import PricingCard from '../components/PricingCard.jsx'

export default function Menu() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const items = useMemo(() =>
    menu.filter(m =>
      (cat === 'All' || m.category === cat) &&
      m.name.toLowerCase().includes(q.toLowerCase())
    ), [q, cat])

  return (
    <div className="container-app py-16 md:py-24">
      <div className="max-w-3xl">
        <span className="text-brand-accent text-xs font-semibold uppercase tracking-[0.2em]">Menu</span>
        <h1 className="mt-2 text-4xl md:text-5xl font-bold text-stone-900">A cup for every craving.</h1>
        <p className="mt-4 text-stone-600">Search a favorite or filter by category — every item is made fresh to order.</p>
      </div>

      <div className="mt-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div className="relative md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search the menu..."
            className="w-full pl-10 pr-4 py-3 rounded-full bg-white border border-stone-200 focus:outline-none focus:border-brand-primary" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat===c ? 'bg-brand-primary text-white' : 'bg-white text-stone-700 border border-stone-200 hover:border-brand-primary'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map(i => <PricingCard key={i.id} {...i} />)}
      </div>

      {items.length === 0 && (
        <p className="mt-16 text-center text-stone-500">No items match that search.</p>
      )}
    </div>
  )
}
