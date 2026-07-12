import { useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

const links = [
  { title: "Home", href: "#home" },
  { title: "About", href: "#about" },
  { title: "Skills", href: "#skills" },
  { title: "Projects", href: "#projects" },
  { title: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-black tracking-wider"
        >
          markinzz
          <span className="text-gray-400">.dev</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="text-gray-300 hover:text-white transition duration-300"
            >
              {link.title}
            </a>
          ))}
        </nav>

        {/* Hire Me Button */}
        <a
          href="#contact"
          className="hidden md:block border border-white rounded-full px-6 py-2 hover:bg-white hover:text-black transition duration-300"
        >
          Hire Me
        </a>

        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10">
          <div className="flex flex-col items-center py-8 gap-6">

            {links.map((link) => (
              <a
                key={link.title}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg text-gray-300 hover:text-white"
              >
                {link.title}
              </a>
            ))}

            <a
              href="#contact"
              className="border border-white rounded-full px-6 py-3 hover:bg-white hover:text-black transition"
            >
              Hire Me
            </a>

          </div>
        </div>
      )}
    </header>
  );
}