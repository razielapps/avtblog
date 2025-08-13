'use client';

import { Sidebar } from 'flowbite-react';
import {
  HiUser,
  HiArrowSmRight,
  HiDocumentText,
  HiOutlineUserGroup,
  HiChartPie,
} from 'react-icons/hi';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SignOutButton } from '@clerk/nextjs';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { useTheme } from 'next-themes';

export default function DashSidebar() {
  const [tab, setTab] = useState('');
  const searchParams = useSearchParams();
  const { user, isSignedIn } = useUser();
  const { theme } = useTheme();

  useEffect(() => {
    const urlParams = new URLSearchParams(searchParams);
    const tabFromUrl = urlParams.get('tab');
    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [searchParams]);

  if (!isSignedIn) {
    return null;
  }

  // AVT Conscience theme colors
  const bgColor =
    theme === 'dark' ? 'bg-[#0a192f] border-[#112240]' : 'bg-[#f4f7f9] border-gray-200';
  const activeBg = theme === 'dark' ? 'bg-[#112240]' : 'bg-gray-200';
  const hoverBg = theme === 'dark' ? 'hover:bg-[#112240]' : 'hover:bg-gray-200';
  const textColor = theme === 'dark' ? 'text-[#e6f1ff]' : 'text-gray-900';
  const accentColor = 'text-[#00bfa6]'; // teal

  return (
    <Sidebar
      className={`w-full md:w-56 shadow-lg border-r ${bgColor} transition-colors duration-300`}
    >
      <Sidebar.Items>
        <Sidebar.ItemGroup className="flex flex-col gap-1">
          {user?.publicMetadata?.isAdmin && (
            <Link href="/dashboard?tab=dash">
              <Sidebar.Item
                active={tab === 'dash' || !tab}
                icon={HiChartPie}
                as="div"
                className={`${tab === 'dash' || !tab ? activeBg : ''} ${hoverBg} ${textColor}`}
              >
                <span className="font-medium">Dashboard</span>
              </Sidebar.Item>
            </Link>
          )}
          <Link href="/dashboard?tab=profile">
            <Sidebar.Item
              active={tab === 'profile'}
              icon={HiUser}
              label={user?.publicMetadata?.isAdmin ? 'Admin' : 'User'}
              labelColor="dark"
              as="div"
              className={`${tab === 'profile' ? activeBg : ''} ${hoverBg} ${textColor}`}
            >
              <span className="font-medium">Profile</span>
            </Sidebar.Item>
          </Link>
          {user?.publicMetadata?.isAdmin && (
            <Link href="/dashboard?tab=posts">
              <Sidebar.Item
                active={tab === 'posts'}
                icon={HiDocumentText}
                as="div"
                className={`${tab === 'posts' ? activeBg : ''} ${hoverBg} ${textColor}`}
              >
                <span className="font-medium">Posts</span>
              </Sidebar.Item>
            </Link>
          )}
          {user?.publicMetadata?.isAdmin && (
            <Link href="/dashboard?tab=users">
              <Sidebar.Item
                active={tab === 'users'}
                icon={HiOutlineUserGroup}
                as="div"
                className={`${tab === 'users' ? activeBg : ''} ${hoverBg} ${textColor}`}
              >
                <span className="font-medium">Users</span>
              </Sidebar.Item>
            </Link>
          )}
          <Sidebar.Item
            icon={HiArrowSmRight}
            className={`${hoverBg} ${accentColor} cursor-pointer`}
          >
            <SignOutButton />
          </Sidebar.Item>
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>
  );
}
