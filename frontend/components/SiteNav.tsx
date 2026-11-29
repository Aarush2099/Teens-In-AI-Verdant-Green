import Link from "next/link"
import { Leaf } from "lucide-react"

const links = [
  { href: "/", label: "New project" },
  { href: "/map", label: "Map" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/plants", label: "Plants" },
]

export default function SiteNav() {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold text-green-700">
          <Leaf className="h-5 w-5" />
          Verdant Green
        </Link>
        <ul className="flex gap-4 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-gray-600 hover:text-green-700">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
