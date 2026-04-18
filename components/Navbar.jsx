import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full h-16 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center hidden md:flex">
            <ul className="flex gap-4">
                <li>
                    <Link href="/" className="text-zinc-800 dark:text-zinc-200 hover:underline">
                        Home
                    </Link>
                </li>
                <li>
                    <Link href="/o-nas" className="text-zinc-800 dark:text-zinc-200 hover:underline"> 
                        O nas
                    </Link>
                </li>
                <li>
                    <Link href="/blog" className="text-zinc-800 dark:text-zinc-200 hover:underline">
                        Blog
                    </Link>
                </li>
            </ul>
        </nav>)
}