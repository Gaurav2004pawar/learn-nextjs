"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-8 py-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">MyApp</h1>

        <ul className="flex gap-6">
          <li>
            <Link href="/home" className="hover:text-yellow-400">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-yellow-400">
              About
            </Link>
          </li>
          <li>
            <Link href="/conatct" className="hover:text-yellow-400">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}