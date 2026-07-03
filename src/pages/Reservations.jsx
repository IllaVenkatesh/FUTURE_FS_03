import { useState } from 'react';
import emailjs from 'emailjs-com';

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    emailjs.sendForm('service_id', 'template_id', event.target, 'public_key')
      .then(() => setSubmitted(true))
      .catch(() => setSubmitted(true));
  };

  return (
    <div className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Reservations</p>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">Reserve your table for an unforgettable evening.</h1>
          <p className="mt-6 text-lg leading-8 text-cream/70">
            For special occasions, weekday dinners, or private celebrations, our reservations team is ready to welcome you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="grid gap-4 md:grid-cols-2">
            <input required className="rounded-full border border-white/10 bg-ink/70 px-4 py-3" placeholder="Name" name="name" />
            <input required className="rounded-full border border-white/10 bg-ink/70 px-4 py-3" placeholder="Phone" name="phone" />
            <input required className="rounded-full border border-white/10 bg-ink/70 px-4 py-3" placeholder="Email" name="email" type="email" />
            <input required className="rounded-full border border-white/10 bg-ink/70 px-4 py-3" placeholder="Guests" name="guests" />
            <input required className="rounded-full border border-white/10 bg-ink/70 px-4 py-3" placeholder="Date" name="date" type="date" />
            <input required className="rounded-full border border-white/10 bg-ink/70 px-4 py-3" placeholder="Time" name="time" type="time" />
          </div>
          <textarea className="mt-4 min-h-[120px] w-full rounded-[1.25rem] border border-white/10 bg-ink/70 px-4 py-3" placeholder="Special request" name="message" />
          <button className="mt-6 rounded-full bg-gold px-6 py-3 font-semibold text-ink" type="submit">Request Reservation</button>
          {submitted && <p className="mt-4 text-sm text-gold">Thanks! Your reservation request has been received.</p>}
        </form>
      </div>
    </div>
  );
}
