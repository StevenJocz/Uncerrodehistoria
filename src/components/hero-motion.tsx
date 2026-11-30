export function HeroMotion() {
  return <svg className="hero-motion" viewBox="0 0 1752 897" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><clipPath id="sun-disc"><circle cx="625" cy="177" r="150"/></clipPath><radialGradient id="cloud-fade" gradientUnits="userSpaceOnUse" cx="260" cy="260" r="265" gradientTransform="translate(0 135) scale(1 .48)"><stop offset="0" stopColor="white"/><stop offset=".62" stopColor="white" stopOpacity=".8"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient><mask id="cloud-mask"><rect width="1752" height="897" fill="url(#cloud-fade)"/></mask></defs>
    <g mask="url(#cloud-mask)"><image className="painted-clouds" href="/images/hero-animado.webp" width="1752" height="897"/></g>
    <g clipPath="url(#sun-disc)"><image className="sun-appearance" href="/images/hero-quitasol.webp" width="1752" height="897"/></g>
    <g className="motion-clouds" fill="#fff6e5" opacity=".48"><path d="M908 65c26-29 68-25 87-7 17-20 53-20 69 3 30-7 54 6 62 24H882c1-9 10-17 26-20Z"/><path d="M107 181c19-21 52-20 67-3 15-16 42-15 54 4 23-5 42 4 48 17H87c2-9 9-15 20-18Z"/><path d="M1130 159c21-24 56-22 72-4 17-17 47-15 60 5 24-5 45 6 51 21h-206c2-10 10-18 23-22Z"/><path d="M290 94c15-17 40-16 52-3 11-12 33-10 42 4 19-4 34 3 39 15H273c1-7 8-14 17-16Z"/><path d="M1317 105c13-16 36-15 46-3 10-11 30-10 39 4 16-4 30 3 34 13h-136c1-6 7-12 17-14Z"/></g>
    <g className="motion-lines" fill="none" stroke="#fff9e8" strokeWidth="3" strokeLinecap="round"><path d="M40 446C175 429 229 405 327 402S466 346 552 353s107 34 203-6 126-74 221-57 134-54 205-53"/><path d="M28 465C164 447 245 423 342 416s140-53 222-51 110 30 203-11 125-67 217-52 135-52 202-52"/></g>
  </svg>;
}
