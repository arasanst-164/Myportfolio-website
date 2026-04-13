import { Bars3Icon } from "@heroicons/react/24/solid";
import { useState } from "react";

export default function Header() {
  const [togglemenu, setTogglemenu] = useState(false);

  return (
    <header className="flex justify-between px-5 py-3 bg-gray-900 relative">

      {/* Logo */}
      <a className="font-bold text-white" href="#home">
        TAMILARASAN.S
      </a>

      {/* Desktop Nav */}
      <nav className="hidden md:block">
        <ul className="flex text-white gap-6">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#project">Project</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Mobile Menu */}
      {togglemenu && (
        <nav className="absolute top-14 left-0 w-full bg-gray-900 flex flex-col items-center py-5 gap-4 md:hidden">
          <ul
            onClick={() => setTogglemenu(prev => !prev)}
            className="flex flex-col text-white gap-4"
          >
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#project">Project</a></li>
            <li><a href="#resume">Resume</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      )}

      {/* Menu Button */}
      <button
        onClick={() => setTogglemenu(prev => !prev)}
        className="block md:hidden"
        aria-label="menu"
      >
        <Bars3Icon className="text-white h-6" />
      </button>

    </header>
  );
}