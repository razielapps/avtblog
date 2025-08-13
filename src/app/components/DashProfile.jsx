'use client';

import { UserProfile } from '@clerk/nextjs';
import { dark, light } from '@clerk/themes';
import { useTheme } from 'next-themes';

export default function DashProfile() {
  const { theme } = useTheme();

  // Custom AVT Conscience theme overrides
  const avtColors = {
    colorPrimary: '#00bfa6', // teal accent
    colorBackground: theme === 'dark' ? '#0a192f' : '#f4f7f9', // dark navy / light grey
    colorText: theme === 'dark' ? '#e6f1ff' : '#1f2937', // silver / dark gray
    colorTextSecondary: theme === 'dark' ? '#8892b0' : '#4b5563',
    borderRadius: '12px',
    fontFamily: 'Inter, sans-serif',
  };

  return (
    <div className="flex justify-center items-center w-full py-8 px-4 bg-transparent">
      <div className="max-w-3xl w-full shadow-lg rounded-xl p-4"
        style={{
          backgroundColor: avtColors.colorBackground,
          border: `1px solid ${theme === 'dark' ? '#112240' : '#d1d5db'}`,
        }}
      >
        <UserProfile
          appearance={{
            baseTheme: theme === 'dark' ? dark : light,
            variables: {
              colorPrimary: avtColors.colorPrimary,
              colorBackground: avtColors.colorBackground,
              colorText: avtColors.colorText,
              colorTextSecondary: avtColors.colorTextSecondary,
              borderRadius: avtColors.borderRadius,
              fontFamily: avtColors.fontFamily,
            },
          }}
          routing="hash"
        />
      </div>
    </div>
  );
}
