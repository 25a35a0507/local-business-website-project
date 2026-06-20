import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-20">
      <div className="container-app py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-white font-display text-xl font-bold">
            <Coffee className="text-brand-accent" /> Urban Brew
          </div>
          <p className="mt-3 text-sm text-stone-400">Fresh coffee, fresh ideas. Hand-roasted beans served in a space designed for slow mornings and big conversations.</p>
        </div>
        <div>
          <h4 className="text-white mb-3 text-base">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/menu" className="hover:text-brand-accent">Menu</Link></li>
            <li><Link to="/about" className="hover:text-brand-accent">About</Link></li>
            <li><Link to="/gallery" className="hover:text-brand-accent">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent">Contact</Link></li>
          </ul>
        </div>
        <div className="text-sm space-y-2">
          <h4 className="text-white mb-3 text-base">Visit Us</h4>
          <p className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-1 text-brand-accent" /> 142 Roast Lane, Downtown</p>
          <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-accent" /> (555) 123-4567</p>
          <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-accent" /> hello@urbanbrew.cafe</p>
        </div>
        <div>
          <h4 className="text-white mb-3 text-base">Follow</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="p-2 rounded-full bg-stone-800 hover:bg-brand-accent hover:text-stone-900 transition"><Instagram className="w-4 h-4" /></a>
            <a href="#" aria-label="Facebook" className="p-2 rounded-full bg-stone-800 hover:bg-brand-accent hover:text-stone-900 transition"><Facebook className="w-4 h-4" /></a>
            <a href="#" aria-label="Twitter" className="p-2 rounded-full bg-stone-800 hover:bg-brand-accent hover:text-stone-900 transition"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800 py-5 text-center text-xs text-stone-500">© {new Date().getFullYear()} Urban Brew Cafe. All rights reserved.</div>
    </footer>
  )
}
