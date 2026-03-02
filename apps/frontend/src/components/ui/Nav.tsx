import Link from "next/link";

const links = [
  ["/", "Home"],
  ["/signup", "Signup"],
  ["/login", "Login"],
  ["/dashboard", "Dashboard"],
  ["/workout", "Workout"],
  ["/food-inbox", "Food Inbox"],
  ["/profile", "Profile"],
  ["/history", "History"]
] as const;

export default function Nav() {
  return (
    <nav className="flex flex-wrap gap-3 border-b p-4">
      {links.map(([href, label]) => (
        <Link key={href} href={href} className="underline">
          {label}
        </Link>
      ))}
    </nav>
  );
}