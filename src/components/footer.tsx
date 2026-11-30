import Link from 'next/link';

export function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div><strong>UN CERRO DE HISTORIAS</strong><p>Historias que nos conectan.</p></div><nav aria-label="Navegación del pie de página"><Link href="/blog">Historias</Link><Link href="/exposiciones">Exposiciones</Link><Link href="/contacto">Contacto</Link><a href="https://www.instagram.com/uncerrodehistorias/" target="_blank" rel="noreferrer">Instagram</a></nav></div><div className="footer-credit">© {new Date().getFullYear()} UN CERRO DE HISTORIAS <span aria-hidden="true">·</span> CREADO POR STEVEN JOCZ</div></footer>;
}
