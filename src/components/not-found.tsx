import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-sm text-muted-foreground">
      <p className="text-4xl font-bold text-foreground">404</p>
      <p>Page not found.</p>
      <Link to="/" className="hover:text-foreground hover:underline">
        Go home
      </Link>
    </main>
  );
}
