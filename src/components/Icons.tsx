export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.4 9.1c.2-.3.5-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.8-.5.4-1.3.7-2 .5-1.1-.2-2.4-.9-3.5-2-1.1-1.1-1.8-2.4-2-3.5-.2-.7.1-1.5.5-1.9z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppSolidIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3 29l6.77-1.78a12.74 12.74 0 0 0 6.24 1.62h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2zm0 23.43h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.6 10.6 0 0 1-1.63-5.65c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.51 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.86-4.77 10.62-10.62 10.62zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55-.18-.01-.4-.01-.61-.01-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

export function ClocheIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5V3.5" />
      <circle cx="12" cy="3" r="0.8" fill="currentColor" stroke="none" />
      <path d="M4.5 16a7.5 7.5 0 0 1 15 0" />
      <path d="M3 16h18" />
      <path d="M4.5 19h15" />
    </svg>
  );
}

export function TwinLeafDivider({ className = 'w-full max-w-[440px]' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#0B3D20]/45 to-[#0B3D20]/65" />
      <svg viewBox="0 0 42 22" className="w-10 h-5 text-[#0B3D20] shrink-0" fill="currentColor">
        <path d="M20.2 19.5C14.8 18.6 9.8 14.3 8.8 7.5c5.8.2 10.6 3.7 11.4 10.2.3.7 0 1.4 0 1.8z" />
        <path d="M21.8 19.5c5.4-.9 10.4-5.2 11.4-12-5.8.2-10.6 3.7-11.4 10.2-.3.7 0 1.4 0 1.8z" opacity="0.88" />
        <path d="M21 19.5c0-4.2 1.2-9.5 4.8-14" stroke="#0B3D20" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d="M18.6 15.2c-2.8-2.2-5.1-3.8-7.5-5" stroke="#F4E9D6" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M23.4 15.2c2.8-2.2 5.1-3.8 7.5-5" stroke="#F4E9D6" strokeWidth="1" fill="none" strokeLinecap="round" />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#0B3D20]/45 to-[#0B3D20]/65" />
    </div>
  );
}

export function LoopingHeartFlourish({ className = 'w-14 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 88 54"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 37c12-10 24-13 38-6 12 6 20 14 27 8 9-7 13-22 3-31-9-7-20-1-22 9-3-10-15-15-22-6-7 9-1 22 14 31 11 7 25 4 38-8" />
    </svg>
  );
}

export function CurvedArrowSvg({ className = 'w-7 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 4C6 16 7 31 25 41" />
      <path d="M20 33l6 9-10 1" />
    </svg>
  );
}
