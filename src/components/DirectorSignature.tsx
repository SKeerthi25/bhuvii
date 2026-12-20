export function DirectorSignature({ className = "w-56 text-forest" }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 320 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Signature of Bhuvaneshwari Madheshwaran"
      >
        <path
          d="M16 48C22 24 38 10 46 16C54 22 32 34 26 36C38 32 52 30 48 44C44 56 26 56 24 46M56 44C62 32 68 20 68 18C68 24 62 42 62 46C66 38 74 34 76 42C78 48 84 44 88 38C90 42 92 48 98 42C104 36 106 42 110 44C116 46 122 34 128 36C134 38 130 46 138 44C146 42 152 36 158 40C162 42 164 46 172 42"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M182 46C188 30 198 18 202 22C206 26 196 42 198 44C202 46 210 34 216 36C222 38 220 46 226 44C234 42 240 34 246 38C252 42 254 46 262 40C272 34 280 38 290 40C298 42 306 38 312 36"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 60C88 55 186 52 296 54"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
