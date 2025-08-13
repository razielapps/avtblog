export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-3xl mx-auto p-6 rounded-lg shadow-md 
                      bg-[#f9fafb] text-[#1f2937] 
                      dark:bg-[#0d1117] dark:text-[#c9d1d9] 
                      transition-colors duration-300">
        
        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-8 
                       text-[#0f766e] dark:text-[#00bfa6]">
          AVT Conscience Blog
        </h1>

        {/* Content */}
        <div className="text-lg leading-relaxed flex flex-col gap-6">
          <p>
            Welcome to <strong>AVT Conscience Blog</strong>! Created by <strong>Conscience E.</strong> — this is a space to share ideas with the developer community.  
            Conscience is a passionate web developer and trained cybersecurity professional.  
            He loves bringing ideas to life, solving problems, and ensuring that those ideas remain secure in cyberspace — both offensively and defensively.
          </p>

          <p>
            The name <strong>AVT</strong> stands for <em>"Autodidactic Versatile Technologist"</em>, a reflection of his self-driven learning journey and deep interest in a variety of topics — especially building and securing systems, as well as developing security tools.
          </p>

          <p>
            This website is built using <span className="font-medium">Next.js</span> and{" "}
            <a
              href="https://go.clerk.com/fgJHKlt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0f766e] dark:text-[#00bfa6] hover:underline"
            >
              Clerk
            </a>.
          </p>

          <p>
            We encourage you to engage with our posts by commenting and interacting with other readers — 
            one of the best ways to deepen your knowledge and broaden your perspective.
          </p>
        </div>
      </div>
    </div>
  );
}
