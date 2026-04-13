import { AiOutlineTwitter, AiOutlineLinkedin, AiOutlineGithub, AiOutlineInstagram } from "react-icons/ai";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6">

      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-5">

        {/* Left */}
        <h1 className="text-xl font-bold">
          Tamilarasan 🚀
        </h1>

        {/* Social Icons */}
        <div className="flex gap-5 my-4 md:my-0 text-2xl">

          <a
            href="https://twitter.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="hover:text-blue-400 transition duration-300"
          >
            <AiOutlineTwitter />
          </a>

          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-400 transition duration-300"
          >
            <AiOutlineLinkedin />
          </a>

          <a
            href="https://github.com/arasanst-164"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-blue-400 transition duration-300"
          >
            <AiOutlineGithub />
          </a>

          <a
            href="https://instagram.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-blue-400 transition duration-300"
          >
            <AiOutlineInstagram />
          </a>

        </div>

        {/* Right */}
        <p className="text-sm text-gray-400">
          © 2026 Tamilarasan. All rights reserved.
        </p>

      </div>

    </footer>
  );
}