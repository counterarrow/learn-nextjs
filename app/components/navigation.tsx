"use client"; //UI will be rendered in client side

import styles from "../styles/navigation.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navigation() {
  const path = usePathname();
  console.log(path);
  return (
    <nav className={styles.nav}>
      <ul>
        <li>
          <Link href="/">Home</Link>
          {path == "/" ? "🔥" : null}
        </li>
        <li>
          <Link href="/about-us">About Us</Link>
          {path == "/about-us" ? "🔥" : null}
        </li>
      </ul>
    </nav>
  );
}
