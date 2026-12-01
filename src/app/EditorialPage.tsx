import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./editorial.module.css";

export default function EditorialPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className={styles.page}>
      <nav aria-label="Portfolio pages">
        <Link href="/">Home</Link>
        <Link href="/work">Case studies</Link>
        <Link href="/web-design-uae">Web design for UAE teams</Link>
        <Link href="/design-engineering">Design engineering</Link>
      </nav>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
