import { NAVIGATION_LINKS } from "@/constants";
import Link from "next/link";
import ThemeToggle from "./togglal_bar";

export function Header() {
  return (
    <header className=" sticky top-0 z-50 dark:bg-gray-900 shadow-md">
      <nav className="flex justify-between md:flex-row flex-col md:items-center p-4">
        <Link href="/" className="font-bold text-lg">
          DevFolio
        </Link>
        <ul className="flex space-x-4 overflow-x-auto scrollbar-hide no-scrollbar">
          {NAVIGATION_LINKS.map((el) => (
            <li key={el.name}>
              <Link href={el.href ?? "/"}>{el.name}</Link>
            </li>
          ))}
          <ThemeToggle />
          {/* <li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li>
                <li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li>
                <li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li>
                <li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li><li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li>

                <li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li>
                <li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li>
                <li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li><li>
                    <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                    <Link href="/about" className="hover:underline">About</Link>
                </li>
                <li>
                    <Link href="/projects" className="hover:underline">Projects</Link>
                </li>
                <li>
                    <Link href="/contact" className="hover:underline">Contact</Link>
                </li> */}
        </ul>
      </nav>
    </header>
  );
}
