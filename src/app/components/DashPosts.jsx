'use client';

import { Button, Modal, Table } from 'flowbite-react';
import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { HiOutlineExclamationCircle } from 'react-icons/hi';

export default function DashPosts() {
  const { user } = useUser();
  const [userPosts, setUserPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [postIdToDelete, setPostIdToDelete] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/post/get', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: user?.publicMetadata?.userMongoId,
          }),
        });
        const data = await res.json();
        if (res.ok) setUserPosts(data.posts);
      } catch (error) {
        console.log(error.message);
      }
    };

    if (user?.publicMetadata?.isAdmin) {
      fetchPosts();
    }
  }, [user?.publicMetadata?.isAdmin, user?.publicMetadata?.userMongoId]);

  const handleDeletePost = async () => {
    setShowModal(false);
    try {
      const res = await fetch('/api/post/delete', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          postId: postIdToDelete,
          userId: user?.publicMetadata?.userMongoId,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setUserPosts((prev) => prev.filter((post) => post._id !== postIdToDelete));
        setPostIdToDelete('');
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  if (!user?.publicMetadata?.isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full py-7 text-center">
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-slate-100">
          You are not an admin!
        </h1>
      </div>
    );
  }

  return (
    <div className="table-auto overflow-x-scroll md:mx-auto p-3 
                    scrollbar scrollbar-track-slate-100 scrollbar-thumb-slate-300 
                    dark:scrollbar-track-slate-900 dark:scrollbar-thumb-slate-700">
      {user?.publicMetadata?.isAdmin && userPosts.length > 0 ? (
        <Table hoverable className="shadow-lg rounded-lg border border-slate-200 dark:border-slate-700">
          <Table.Head className="bg-slate-100 dark:bg-slate-800">
            <Table.HeadCell className="text-gray-800 dark:text-slate-200">Date updated</Table.HeadCell>
            <Table.HeadCell className="text-gray-800 dark:text-slate-200">Post image</Table.HeadCell>
            <Table.HeadCell className="text-gray-800 dark:text-slate-200">Post title</Table.HeadCell>
            <Table.HeadCell className="text-gray-800 dark:text-slate-200">Category</Table.HeadCell>
            <Table.HeadCell className="text-gray-800 dark:text-slate-200">Delete</Table.HeadCell>
            <Table.HeadCell className="text-gray-800 dark:text-slate-200">Edit</Table.HeadCell>
          </Table.Head>
          {userPosts.map((post) => (
            <Table.Body className="divide-y" key={post._id}>
              <Table.Row className="bg-white dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition">
                <Table.Cell className="text-gray-700 dark:text-slate-200">
                  {new Date(post.updatedAt).toLocaleDateString()}
                </Table.Cell>
                <Table.Cell>
                  <Link href={`/post/${post.slug}`}>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-20 h-10 object-cover rounded-md bg-slate-200 dark:bg-slate-600"
                    />
                  </Link>
                </Table.Cell>
                <Table.Cell>
                  <Link
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    href={`/post/${post.slug}`}
                  >
                    {post.title}
                  </Link>
                </Table.Cell>
                <Table.Cell className="text-gray-600 dark:text-slate-300">{post.category}</Table.Cell>
                <Table.Cell>
                  <span
                    className="font-medium text-red-500 hover:underline cursor-pointer"
                    onClick={() => {
                      setShowModal(true);
                      setPostIdToDelete(post._id);
                    }}
                  >
                    Delete
                  </span>
                </Table.Cell>
                <Table.Cell>
                  <Link
                    className="text-emerald-600 dark:text-emerald-400 hover:underline"
                    href={`/dashboard/update-post/${post._id}`}
                  >
                    Edit
                  </Link>
                </Table.Cell>
              </Table.Row>
            </Table.Body>
          ))}
        </Table>
      ) : (
        <p className="text-gray-600 dark:text-slate-300">You have no posts yet!</p>
      )}

      {/* Delete Confirmation Modal */}
      <Modal show={showModal} onClose={() => setShowModal(false)} popup size="md">
        <Modal.Header className="bg-slate-100 dark:bg-slate-800" />
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="h-14 w-14 text-slate-500 dark:text-slate-300 mb-4 mx-auto" />
            <h3 className="mb-5 text-lg text-slate-700 dark:text-slate-300">
              Are you sure you want to delete this post?
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="failure" onClick={handleDeletePost}>
                Yes, I&apos;m sure
              </Button>
              <Button color="gray" onClick={() => setShowModal(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}
