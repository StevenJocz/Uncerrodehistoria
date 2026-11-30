import type { ReactNode } from 'react';
import Link from 'next/link';
import { Header } from './header';

export function InsidePage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return <><Header/><main className="inside-page"><header className="inside-heading"><Link className="blog-back" href="/">← Volver al inicio</Link><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{intro && <p className="inside-lead">{intro}</p>}<span className="inside-decoration" aria-hidden="true">✳</span></header>{children}</main></>;
}

