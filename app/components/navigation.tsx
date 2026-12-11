"use client"; //UI will be rendered in client side

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navigation() {
  const path = usePathname();
  const [count, setCounter] = useState(0);
  console.log(path);
  return (
    <nav>
      <ul>
        <li>
          <Link href="/">Home</Link>
          {path == "/" ? "🔥" : null}
        </li>
        <li>
          <Link href="/about-us">About Us</Link>
          {path == "/about-us" ? "🔥" : null}
        </li>
        <li>
          <button
            onClick={() => {
              setCounter((c) => c + 1);
            }}
          >
            {count}{" "}
          </button>
        </li>
      </ul>
    </nav>
  );
}
