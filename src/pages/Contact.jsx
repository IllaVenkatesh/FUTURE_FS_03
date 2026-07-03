import { Mail, MapPin, Phone, Clock3, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <div className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Contact</p>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">A warm welcome awaits your enquiry.</h1>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {[
              { icon: <MapPin />, title: 'Visit Us', text: '14 Beach Road, Kakinada, Andhra Pradesh' },
              { icon: <Phone />, title: 'Call', text: '+91 98765 43210' },
              { icon: <Mail />, title: 'Email', text: 'dining@coastalspice.in' },
              { icon: <Clock3 />, title: 'Hours', text: 'Daily 8:00 AM to 11:00 PM' },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <div className="text-gold">{item.icon}</div>
                <h3 className="mt-3 font-display text-2xl text-cream">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-cream/70">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <iframe
              title="Coastal Spice Location"
              src="https://www.google.com/maps?q=Kakinada&output=embed"
              className="h-[320px] w-full rounded-[1.25rem]"
              loading="lazy"
            />
            <div className="mt-6 flex flex-wrap gap-4">
              <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-semibold text-ink"><MessageCircle size={16} /> WhatsApp</a>
              <a href="tel:+919876543210" className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-3 font-semibold text-gold">Call Now</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
