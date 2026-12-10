import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="nav">
      <Link href="/" className="nav-logo">
        🍲 NextBites
      </Link>
    </nav>
  );
}