'use client';

import { Footer } from 'flowbite-react';
import Link from 'next/link';
import {
  BsFacebook,
  BsInstagram,
  BsTwitter,
  BsGithub,
  BsDribbble,
} from 'react-icons/bs';
import { useTheme } from 'next-themes';

export default function FooterCom() {
  const { theme } = useTheme();
  const footerBg = theme === 'dark' ? 'bg-[#0a192f]' : 'bg-[#f4f7f9]';
  const textColor = theme === 'dark' ? 'text-[#e6f1ff]' : 'text-gray-800';
  const accentBorder = 'border-t-8 border-[#00bfa6]';

  return (
    <Footer container className={`${footerBg} ${accentBorder} border-x-0`}>
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="grid w-full justify-between sm:flex md:grid-cols-1">
          {/* Branding */}
          <div className="mt-5">
            <Link
              href="/"
              className={`self-center whitespace-nowrap text-lg sm:text-xl font-semibold ${textColor}`}
            >
              <span className="px-2 py-1 bg-gradient-to-r from-[#00bfa6] to-[#00a896] rounded-lg text-white shadow-md">
                AVT
              </span>
              <span className="ml-1">Conscience</span>
            </Link>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 gap-8 mt-4 sm:grid-cols-3 sm:gap-6">
            <div>
              <Footer.Title title="About" className={textColor} />
              <Footer.LinkGroup col>
                <Footer.Link
                  href="https://www.github.com/razielapps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00bfa6] transition-colors"
                >
                  Github Repo
                </Footer.Link>
                <Footer.Link
                  href="/about"
                  className="hover:text-[#00bfa6] transition-colors"
                >
                  AVT Blog
                </Footer.Link>
              </Footer.LinkGroup>
            </div>
            <div>
              <Footer.Title title="Follow us" className={textColor} />
              <Footer.LinkGroup col>
                <Footer.Link
                  href="https://www.github.com/razielapps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00bfa6] transition-colors"
                >
                  Github
                </Footer.Link>
                <Footer.Link
                  href="#"
                  className="hover:text-[#00bfa6] transition-colors"
                >
                  Discord
                </Footer.Link>
              </Footer.LinkGroup>
            </div>
            <div>
              <Footer.Title title="Legal" className={textColor} />
              <Footer.LinkGroup col>
                <Footer.Link
                  href="#"
                  className="hover:text-[#00bfa6] transition-colors"
                >
                  Privacy Policy
                </Footer.Link>
                <Footer.Link
                  href="#"
                  className="hover:text-[#00bfa6] transition-colors"
                >
                  Terms &amp; Conditions
                </Footer.Link>
              </Footer.LinkGroup>
            </div>
          </div>
        </div>

        {/* Divider */}
        <Footer.Divider className="border-[#00bfa6]/30" />

        {/* Bottom Row */}
        <div className="w-full sm:flex sm:items-center sm:justify-between">
          <Footer.Copyright
            href="#"
            by="AVT Conscience"
            year={new Date().getFullYear()}
            className={textColor}
          />
          <div className="flex gap-6 sm:mt-0 mt-4 sm:justify-center">
            <Footer.Icon href="#" icon={BsFacebook} className="hover:text-[#00bfa6]" />
            <Footer.Icon href="#" icon={BsInstagram} className="hover:text-[#00bfa6]" />
            <Footer.Icon href="#" icon={BsTwitter} className="hover:text-[#00bfa6]" />
            <Footer.Icon href="https://github.com/" icon={BsGithub} className="hover:text-[#00bfa6]" />
            <Footer.Icon href="#" icon={BsDribbble} className="hover:text-[#00bfa6]" />
          </div>
        </div>
      </div>
    </Footer>
  );
}
