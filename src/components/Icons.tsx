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

export function BotanicalCorner({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate corner stem */}
      <path d="M6 54C6 28 24 8 54 6" opacity="0.65" />
      <path d="M11 42C12 24 26 12 44 10" opacity="0.4" />
      {/* Tiny corner flower petals */}
      <circle cx="15" cy="15" r="2.2" fill="currentColor" stroke="none" opacity="0.7" />
      <path d="M15 9.5C16.6 11.2 16.6 13 15 14C13.4 13 13.4 11.2 15 9.5Z" fill="currentColor" stroke="none" opacity="0.42" />
      <path d="M20.5 15C18.8 16.6 17 16.6 16 15C17 13.4 18.8 13.4 20.5 15Z" fill="currentColor" stroke="none" opacity="0.42" />
      <path d="M15 20.5C13.4 18.8 13.4 17 15 16C16.6 17 16.6 18.8 15 20.5Z" fill="currentColor" stroke="none" opacity="0.42" />
      <path d="M9.5 15C11.2 13.4 13 13.4 14 15C13 16.6 11.2 16.6 9.5 15Z" fill="currentColor" stroke="none" opacity="0.42" />
      {/* Small side botanical leaves */}
      <path d="M26 10C30 4 36 4 38 9C33 11 29 11 26 10Z" opacity="0.6" />
      <path d="M10 28C4 32 4 38 9 40C11 35 11 31 10 28Z" opacity="0.6" />
      <circle cx="48" cy="7" r="1.4" fill="currentColor" stroke="none" opacity="0.55" />
      <circle cx="7" cy="49" r="1.4" fill="currentColor" stroke="none" opacity="0.55" />
    </svg>
  );
}

export function FloralSprig({ className = 'w-7 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 16C10 13 16 11 23 11" opacity="0.7" />
      <path d="M9 13.5C8 9 11 6 14 8.5C13 11 11 12.5 9 13.5Z" opacity="0.65" />
      <path d="M13 12.5C14 16 17.5 18 19.5 15C17.5 13 15.5 12.5 13 12.5Z" opacity="0.55" />
      {/* Tiny 5-petal blossom */}
      <circle cx="27" cy="11" r="1.7" fill="currentColor" stroke="none" opacity="0.85" />
      <circle cx="27" cy="6.6" r="2.1" fill="currentColor" stroke="none" opacity="0.32" />
      <circle cx="31.2" cy="9.6" r="2.1" fill="currentColor" stroke="none" opacity="0.32" />
      <circle cx="29.6" cy="14.4" r="2.1" fill="currentColor" stroke="none" opacity="0.32" />
      <circle cx="24.4" cy="14.4" r="2.1" fill="currentColor" stroke="none" opacity="0.32" />
      <circle cx="22.8" cy="9.6" r="2.1" fill="currentColor" stroke="none" opacity="0.32" />
    </svg>
  );
}

