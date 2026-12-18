// Shown for any URL that doesn't match a route.
import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-brand-50 p-6 text-center">
      <p className="text-6xl font-extrabold text-brand-600">404</p>
      <h1 className="text-2xl font-bold text-brand-900">Esta página no existe</h1>
      <Link to="/" className="font-semibold text-brand-600 hover:underline">
        Volver al inicio
      </Link>
    </main>
  );
}
