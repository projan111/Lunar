"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Collections", href: "/collections" },
    { name: "Designers", href: "/designers" },
    { name: "Editorials", href: "/editorials" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const navClasses = isScrolled
    ? "bg-[#E8EADE] text-black shadow-md"
    : "bg-transparent text-black";
  const linkClasses = isScrolled
    ? "text-gray-800 hover:text-black"
    : "text-black hover:text-zinc-700";
  const logoSrc = isScrolled ? "/logo/logo-black.png" : "/logo/logo-black.png";

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${navClasses}`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl font-bold">
            <Image src={logoSrc} alt="Nova Logo" width={150} height={150} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`${linkClasses} transition-colors duration-300 font-medium`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-6">
            <button className={`${linkClasses} transition-colors`}>
              <Search size={20} />
            </button>
            <button className={`${linkClasses} transition-colors`}>
              <ShoppingBag size={20} />
            </button>
            <button
              className={`md:hidden ${linkClasses}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${linkClasses} py-2 border-b border-gray-200`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
