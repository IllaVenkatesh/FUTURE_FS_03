import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-20">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-gold">404</p>
        <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">The page you seek is not on the menu.</h1>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-gold px-6 py-3 font-semibold text-ink">Return Home</Link>
      </div>
    </div>
  );
}
