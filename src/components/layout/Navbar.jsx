import React, { useState } from "react";
import { Button } from "../ui/button";
import {
  AlignJustify,
  Moon,
  Sun,
  X,
  Twitter,
  Linkedin,
  Instagram,
  Palette
} from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  const navButtons = [
    { icon: "/notes.png", label: "Notes", link: "/notes" },
    { icon: "/blog.png", label: "Blog", link: "/blogs" },
    // { icon: "/projects.png", label: "Projects", link: "/projects" },
    { icon: "/logo.png", label: "About", link: "/me" },
  ];

  const handleclick = () => {
    setIsOpen(!isOpen);
  };

  const handleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <nav className="md:px-4 flex items-center justify-between bg-background lg:bg-transparent rounded-md bg-clip-padding backdrop-filter lg:backdrop-blur-xl lg:bg-opacity-30 fixed w-full md:h-16 h-16">
      <div
        className={`borderb w-full md:h-16 h-16 md:p-0 px-2 flex items-center justify-between bg-transparent relative ${
          isOpen ? "pointer-events-none" : ""
        }`}
      >
        {/* Logo */}
        <div className="logo flex items-center gap-2 text-accent">
          <img src="/logo.png" className="h-6 w-6" alt="Logo" />
          <Link
            to={"/"}
            className="font-semibold text-[17px] lg:text-[16px] hover:underline underline-offset-4 cursor-pointer"
          >
            aftab.design
          </Link>
        </div>

        {/* Desktop Buttons */}
        <div className={`buttons flex gap-3 ${isOpen ? "hidden" : ""}`}>
          {navButtons.map((btn, index) => (
            <Link to={btn.link} key={index}>
              <Button className="md:flex text-accent hidden shadow-none bg-transparent items-center justify-center gap-1">
                <img src={btn.icon} className="h-4" alt={btn.label} />
                <span className="text-[16px]">{btn.label}</span>
              </Button>
            </Link>
          ))}

          <div className="flex items-center justify-center space-x-1">
            
            {/* Mobile Toggle */}
            <Button
              onClick={handleclick}
              className="text-xl px-0 flex items-center md:hidden hover:text-accent"
            >
              {isOpen ? (
                <X size={24} className="text-foreground !size-auto" />
              ) : (
                <AlignJustify size={24} className="text-foreground !size-auto" />
              )}
            </Button>

            {/* Theme Toggle */}
            <Button
              onClick={handleTheme}
              className="text-xl px-0 flex items-center"
            >
              {theme === "light" ? (
                <Sun size={16} className="text-foreground !size-auto" />
              ) : (
                <Moon size={16} className="text-foreground !size-auto" />
              )}
            </Button>

            {/* Canva (Lucide Alternative) */}
            <Link to="https://canva.com" target="_blank">
              <Button className="text-xl px-0 flex items-center hover:text-foreground">
                <Palette size={22} />
              </Button>
            </Link>

            {/* Twitter */}
            <Link to="https://twitter.com" target="_blank">
              <Button className="text-xl px-0 flex items-center hover:text-foreground">
                <Twitter size={22} />
              </Button>
            </Link>

            {/* LinkedIn */}
            <Link to="https://linkedin.com" target="_blank">
              <Button className="text-xl px-0 flex items-center hover:text-foreground">
                <Linkedin size={22} />
              </Button>
            </Link>

            {/* Instagram */}
            <Link to="https://instagram.com" target="_blank">
              <Button className="text-xl px-0 flex items-center hover:text-foreground">
                <Instagram size={22} />
              </Button>
            </Link>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 z-50 items-center w-full bg-secondary h-screen p-4 rounded-md shadow-lg flex flex-col gap-4">
          {navButtons.map((btn, index) => (
            <Link
              to={btn.link}
              key={index}
              onClick={() => setIsOpen(false)}
            >
              <Button
                size={"xl"}
                className="flex text-accent bg-transparent w-44 mt-8 items-center gap-2 justify-start"
              >
                <img src={btn.icon} className="h-10" alt={btn.label} />
                <span className="text-[18px]">{btn.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
