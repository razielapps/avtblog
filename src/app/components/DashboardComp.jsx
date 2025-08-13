'use client';

import { useEffect, useState } from 'react';
import {
  HiArrowNarrowUp,
  HiDocumentText,
  HiOutlineUserGroup,
} from 'react-icons/hi';
import { Button, Table } from 'flowbite-react';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';

export default function DashboardComp() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalPosts, setTotalPosts] = useState(0);
  const [lastMonthUsers, setLastMonthUsers] = useState(0);
  const [lastMonthPosts, setLastMonthPosts] = useState(0);
  const { user } = useUser();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch('/api/user/get', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ limit: 5 }),
        });
        const data = await res.json();
        if (res.ok) {
          setUsers(data.users);
          setTotalUsers(data.totalUsers);
          setLastMonthUsers(data.lastMonthUsers);
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/post/get', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ limit: 5 }),
        });
        const data = await res.json();
        if (res.ok) {
          setPosts(data.posts);
          setTotalPosts(data.totalPosts);
          setLastMonthPosts(data.lastMonthPosts);
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    if (user?.publicMetadata?.isAdmin) {
      fetchUsers();
      fetchPosts();
    }
  }, [user]);

  return (
    <div className="p-3 md:mx-auto">
      <div className="flex-wrap flex gap-4 justify-center">
        {/* Total Users Card */}
        <div className="flex flex-col p-3 bg-[#F5F7FA] dark:bg-[#121212] gap-4 md:w-72 w-full rounded-md shadow-lg border border-[#E0E0E0] dark:border-[#1E1E1E]">
          <div className="flex justify-between">
            <div>
              <h3 className="text-[#4A4A4A] dark:text-[#A0A0A0] text-md uppercase">
                Total Users
              </h3>
              <p className="text-2xl text-[#1E1E1E] dark:text-[#E0E0E0]">
                {totalUsers}
              </p>
            </div>
            <HiOutlineUserGroup className="bg-[#007ACC] dark:bg-[#00AEEF] text-white rounded-full text-5xl p-3 shadow-md" />
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-green-500 flex items-center">
              <HiArrowNarrowUp />
              {lastMonthUsers}
            </span>
            <div className="text-[#4A4A4A] dark:text-[#A0A0A0]">Last month</div>
          </div>
        </div>

        {/* Total Posts Card */}
        <div className="flex flex-col p-3 bg-[#F5F7FA] dark:bg-[#121212] gap-4 md:w-72 w-full rounded-md shadow-lg border border-[#E0E0E0] dark:border-[#1E1E1E]">
          <div className="flex justify-between">
            <div>
              <h3 className="text-[#4A4A4A] dark:text-[#A0A0A0] text-md uppercase">
                Total Posts
              </h3>
              <p className="text-2xl text-[#1E1E1E] dark:text-[#E0E0E0]">
                {totalPosts}
              </p>
            </div>
            <HiDocumentText className="bg-[#007ACC] dark:bg-[#00AEEF] text-white rounded-full text-5xl p-3 shadow-md" />
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-green-500 flex items-center">
              <HiArrowNarrowUp />
              {lastMonthPosts}
            </span>
            <div className="text-[#4A4A4A] dark:text-[#A0A0A0]">Last month</div>
          </div>
        </div>
      </div>

      {/* Tables Section */}
      <div className="flex flex-wrap gap-4 py-3 mx-auto justify-center">
        {/* Recent Users */}
        <div className="flex flex-col w-full md:w-auto shadow-lg p-2 rounded-md bg-[#F5F7FA] dark:bg-[#121212] border border-[#E0E0E0] dark:border-[#1E1E1E]">
          <div className="flex justify-between p-3 text-sm font-semibold">
            <h1 className="text-center p-2 text-[#1E1E1E] dark:text-[#E0E0E0]">
              Recent users
            </h1>
            <Button
              className="rounded-md"
              style={{
                borderColor: '#007ACC',
                color: '#007ACC',
              }}
              outline
            >
              <Link href={'/dashboard?tab=users'}>See all</Link>
            </Button>
          </div>
          <Table hoverable>
            <Table.Head>
              <Table.HeadCell>User image</Table.HeadCell>
              <Table.HeadCell>Username</Table.HeadCell>
            </Table.Head>
            {users &&
              users.map((user) => (
                <Table.Body key={user._id} className="divide-y">
                  <Table.Row className="bg-white dark:bg-[#1E1E1E]">
                    <Table.Cell>
                      <img
                        src={user.profilePicture}
                        alt="user"
                        className="w-10 h-10 rounded-full bg-gray-400"
                      />
                    </Table.Cell>
                    <Table.Cell className="text-[#1E1E1E] dark:text-[#E0E0E0]">
                      {user.username}
                    </Table.Cell>
                  </Table.Row>
                </Table.Body>
              ))}
          </Table>
        </div>

        {/* Recent Posts */}
        <div className="flex flex-col w-full md:w-auto shadow-lg p-2 rounded-md bg-[#F5F7FA] dark:bg-[#121212] border border-[#E0E0E0] dark:border-[#1E1E1E]">
          <div className="flex justify-between p-3 text-sm font-semibold">
            <h1 className="text-center p-2 text-[#1E1E1E] dark:text-[#E0E0E0]">
              Recent posts
            </h1>
            <Button
              className="rounded-md"
              style={{
                borderColor: '#007ACC',
                color: '#007ACC',
              }}
              outline
            >
              <Link href={'/dashboard?tab=posts'}>See all</Link>
            </Button>
          </div>
          <Table hoverable>
            <Table.Head>
              <Table.HeadCell>Post image</Table.HeadCell>
              <Table.HeadCell>Post Title</Table.HeadCell>
              <Table.HeadCell>Category</Table.HeadCell>
            </Table.Head>
            {posts &&
              posts.map((post) => (
                <Table.Body key={post._id} className="divide-y">
                  <Table.Row className="bg-white dark:bg-[#1E1E1E]">
                    <Table.Cell>
                      <img
                        src={post.image}
                        alt="post"
                        className="w-14 h-10 rounded-md bg-gray-400"
                      />
                    </Table.Cell>
                    <Table.Cell className="w-96 text-[#1E1E1E] dark:text-[#E0E0E0]">
                      {post.title}
                    </Table.Cell>
                    <Table.Cell className="w-5 text-[#4A4A4A] dark:text-[#A0A0A0]">
                      {post.category}
                    </Table.Cell>
                  </Table.Row>
                </Table.Body>
              ))}
          </Table>
        </div>
      </div>
    </div>
  );
}
