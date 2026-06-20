import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Coffee } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-brand-bg/80 border-b border-stone-200">
      <div className="container-app flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-brand-primary">
          <Coffee className="w-6 h-6 text-brand-accent" /> Urban Brew
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end
              className={({isActive}) => `relative text-sm font-medium transition-colors ${isActive ? 'text-brand-primary' : 'text-stone-600 hover:text-brand-primary'}`}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-accent !py-2 !px-5 text-sm">Book a Table</Link>
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{height:0, opacity:0}} animate={{height:'auto', opacity:1}} exit={{height:0, opacity:0}}
            className="md:hidden overflow-hidden border-t border-stone-200 bg-white">
            <div className="flex flex-col p-4 gap-3">
              {links.map(l => (
                <NavLink key={l.to} to={l.to} end onClick={() => setOpen(false)}
                  className={({isActive}) => `py-2 ${isActive ? 'text-brand-primary font-semibold' : 'text-stone-700'}`}>
                  {l.label}
                </NavLink>
              ))}
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-accent text-sm">Book a Table</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
