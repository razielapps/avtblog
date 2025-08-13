'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeCom({ children }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className={theme}>
      <div
        className="
          min-h-screen transition-colors duration-300
          bg-[#f9fafb] text-[#1f2937]      /* Light mode: off-white background, slate text */
          dark:bg-[#0d1117] dark:text-[#c9d1d9] /* Dark mode: GitHub dark theme vibes */
        "
      >
        {children}
      </div>
    </div>
  );
}
