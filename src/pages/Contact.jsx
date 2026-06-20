import ContactForm from '../components/ContactForm.jsx'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Contact() {
  return (
    <div className="container-app py-16 md:py-24">
      <div className="max-w-3xl">
        <span className="text-brand-accent text-xs font-semibold uppercase tracking-[0.2em]">Contact</span>
        <h1 className="mt-2 text-4xl md:text-5xl font-bold text-stone-900">Let's talk coffee.</h1>
        <p className="mt-4 text-stone-600">Questions, reservations, private events — we'd love to hear from you.</p>
      </div>

      <div className="mt-12 grid lg:grid-cols-2 gap-10">
        <div className="card p-8">
          <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
          <ContactForm />
        </div>

        <div className="space-y-4">
          <InfoRow icon={MapPin} title="Visit" text="142 Roast Lane, Downtown" />
          <InfoRow icon={Phone} title="Call" text="(555) 123-4567" />
          <InfoRow icon={Mail} title="Email" text="hello@urbanbrew.cafe" />
          <InfoRow icon={Clock} title="Hours" text={<>Mon–Fri: 7am – 9pm<br />Sat–Sun: 8am – 10pm</>} />

          <div className="card overflow-hidden">
            <iframe
              title="map"
              className="w-full h-72 border-0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-74.01,40.70,-73.97,40.73&layer=mapnik"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon: Icon, title, text }) {
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl bg-brand-bg flex items-center justify-center text-brand-primary">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="font-semibold text-stone-900">{title}</div>
        <div className="text-stone-600 text-sm">{text}</div>
      </div>
    </div>
  )
}
