import { useEffect, useState } from "react";
// import { Disclosure } from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
  // ChevronDownIcon,
} from "@heroicons/react/24/outline";
import logo from "../assets/images/logo.svg";

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleScroll = () => {
      setMobileOpen(false);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mobileOpen]);

  return (
    <header className="p-6 md:p-12 md:px-20 absolute top-0 left-0 w-full z-50">
      <nav className=" w-full flex justify-between">
        <img src={logo} alt="Sunnyside Logo" className="" />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 ml-auto text-white text-lg font-medium font-sans">
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Projects</a>
          <a
            href="#"
            className="bg-white text-black py-4 px-9 rounded-full uppercase text-sm 
             hover:bg-white/20 hover:backdrop-blur-md  hover:border-white/30
             transition duration-300 ease-in-out"
          >
            Contact
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden relative text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <XMarkIcon className="w-6 h-6" />
          ) : (
            <Bars3Icon className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40  flex items-start justify-center "
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="relative bg-white p-6 w-[87.5%] max-w-sm  space-y-4 top-24 h-[45%] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Triangle at top-right */}
            <div className="absolute -top-7 right-0 w-0 h-0 border-l-[28px] border-r-[-6px] border-b-[32px] border-l-transparent border-r-transparent border-b-white" />

            {/* Menu items or content goes here */}
            <nav className="flex flex-col items-center gap-6 text-xl font-medium">
              <a href="#">About</a>
              <a href="#">Services</a>
              <a href="#">Projects</a>
              <a
                href="#"
                className="py-3.5 px-9 bg-yellow-200 rounded-full "
                role="button"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
