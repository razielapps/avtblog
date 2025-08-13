'use client';

import { Button, Navbar, TextInput } from 'flowbite-react';
import Link from 'next/link';
import { AiOutlineSearch } from 'react-icons/ai';
import { FaMoon, FaSun } from 'react-icons/fa';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTheme } from 'next-themes';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { dark, light } from '@clerk/themes';
import { useEffect, useState } from 'react';

export default function Header() {
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(searchParams);
    urlParams.set('searchTerm', searchTerm);
    router.push(`/search?${urlParams.toString()}`);
  };

  useEffect(() => {
    const searchTermFromUrl = searchParams.get('searchTerm');
    if (searchTermFromUrl) setSearchTerm(searchTermFromUrl);
  }, [searchParams]);

  const bgColor = theme === 'dark' ? 'bg-[#0a192f]' : 'bg-[#f4f7f9]';
  const textColor = theme === 'dark' ? 'text-[#e6f1ff]' : 'text-gray-800';
  const activeLink = 'text-[#00bfa6] font-semibold';

  return (
    <Navbar fluid className={`${bgColor} border-b-2 border-[#00bfa6]/40`}>
      {/* Brand */}
      <Link
        href="/"
        className={`self-center whitespace-nowrap text-sm sm:text-xl font-semibold ${textColor}`}
      >
        <span className="px-2 py-1 bg-gradient-to-r from-[#00bfa6] to-[#00a896] rounded-lg text-white shadow-sm">
          AVT
        </span>
        <span className="ml-1">Conscience</span>
      </Link>

      {/* Search (Desktop) */}
      <form onSubmit={handleSubmit} className="hidden lg:inline">
        <TextInput
          type="text"
          placeholder="Search..."
          rightIcon={AiOutlineSearch}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </form>

      {/* Search Button (Mobile) */}
      <Button className="w-12 h-10 lg:hidden" color="gray" pill>
        <AiOutlineSearch />
      </Button>

      {/* Right Controls */}
      <div className="flex gap-2 md:order-2">
        {/* Theme Toggle */}
        <Button
          className="w-12 h-10 hidden sm:inline"
          color="gray"
          pill
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? <FaSun /> : <FaMoon />}
        </Button>

        {/* Auth */}
        <SignedIn>
          <UserButton
            appearance={{
              baseTheme: theme === 'light' ? light : dark,
            }}
            userProfileUrl="/dashboard?tab=profile"
          />
        </SignedIn>
        <SignedOut>
          <Link href="/sign-in">
            <Button gradientDuoTone="greenToBlue" outline>
              Sign In
            </Button>
          </Link>
        </SignedOut>

        {/* Mobile Nav Toggle */}
        <Navbar.Toggle />
      </div>

      {/* Navigation Links */}
      <Navbar.Collapse>
        <Link href="/">
          <Navbar.Link
            active={path === '/'}
            as="div"
            className={path === '/' ? activeLink : textColor}
          >
            Home
          </Navbar.Link>
        </Link>
        <Link href="/about">
          <Navbar.Link
            active={path === '/about'}
            as="div"
            className={path === '/about' ? activeLink : textColor}
          >
            About
          </Navbar.Link>
        </Link>
        <Link href="/projects">
          <Navbar.Link
            active={path === '/projects'}
            as="div"
            className={path === '/projects' ? activeLink : textColor}
          >
            Projects
          </Navbar.Link>
        </Link>
      </Navbar.Collapse>
    </Navbar>
  );
}
