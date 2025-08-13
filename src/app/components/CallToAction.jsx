import { Button } from 'flowbite-react';

export default function CallToAction() {
  return (
    <div className="flex flex-col sm:flex-row p-4 border border-[#00AEEF] dark:border-[#007ACC] justify-center items-center rounded-tl-3xl rounded-br-3xl text-center bg-[#F5F7FA] dark:bg-[#121212] shadow-md">
      <div className="flex-1 justify-center flex flex-col">
        <h2 className="text-2xl font-semibold text-[#1E1E1E] dark:text-[#E0E0E0]">
  Want to sharpen your skills in Cybersecurity, Python, and JavaScript?
</h2>
<p className="text-[#4A4A4A] dark:text-[#A0A0A0] my-2">
  Explore a curated collection of resources and hands-on projects to level up your expertise.
</p>

        <Button
          className="rounded-tl-xl rounded-bl-none shadow-lg hover:scale-105 transition-transform duration-200"
          style={{
            background: 'linear-gradient(135deg, #007ACC 0%, #00AEEF 100%)',
            color: '#fff',
            border: 'none'
          }}
        >
          <a
            href="https://github.com/razielapps"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white no-underline"
          >
            AVT CONSCIENCE REPOSITORY
          </a>
        </Button>
      </div>
      <div className="p-6 flex-1">
        <img
          src="https://images.wallpapersden.com/image/download/cybersecurity-core_bmdrZ2mUmZqaraWkpJRmbmdsrWZlbWU.jpg"
          alt="Cyber Illustration"
          className="rounded-xl shadow-md border border-[#E0E0E0] dark:border-[#1E1E1E]"
        />
      </div>
    </div>
  );
}
