export function AreaIcon({ name }: { name: string }) {
  return <svg className="area-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'historias' && <><path d="M24 12C18 8 12 7 5 9v27c7-2 13-1 19 4 6-5 12-6 19-4V9c-7-2-13-1-19 3Z"/><path d="M24 12v28"/></>}
    {name === 'agenda' && <><rect x="6" y="9" width="36" height="33" rx="3"/><path d="M6 18h36M15 5v9M33 5v9"/></>}
    {name === 'comunidad' && <><circle cx="24" cy="13" r="7"/><path d="M11 40v-3a13 13 0 0 1 26 0v3M8 27a6 6 0 1 1 5-10M40 27a6 6 0 1 0-5-10M3 39v-2a10 10 0 0 1 8-10M45 39v-2a10 10 0 0 0-8-10"/></>}
  </svg>;
}
