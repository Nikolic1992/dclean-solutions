import React, { useState } from "react";
import { FaPhoneVolume } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import Logo from "../assets/logo.png";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { name: "Pocetna", href: "#pocetna" },
    { name: "Usluge", href: "#usluge" },
    { name: "O nama", href: "#o-nama" },
    { name: "Galerija", href: "#galerija" },
    { name: "Kontakt", href: "#kontakt" },
  ];

  return (
    <nav className="sticky top-0 bg-[#027E43] shadow-lg z-50">
      <div className="w-full mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#pocetna">
            <img
              src={Logo}
              alt="DClean Solutions logo"
              className="w-16 h-16 cursor-pointer bg-white rounded-xl p-2 shadow-md sm:w-20 sm:h-20"
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex gap-6 text-green-50 font-medium">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="cursor-pointer hover:text-green-300 hover:underline transition text-lg"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Call Button */}
          <a href="tel:+381649055277" className="hidden lg:block">
            <button className="flex items-center gap-2 bg-white px-5 py-3 rounded-xl font-semibold shadow-lg group hover:bg-green-600 hover:cursor-pointer transition-all">
              <FaPhoneVolume
                size={22}
                className="text-green-700 group-hover:text-white transition-colors"
              />
              <span className="group-hover:text-white transition-colors">
                INFORMACIJE
              </span>
            </button>
          </a>

          {/* Mobile: Call & Hamburger Buttons */}
          <div className="flex items-center gap-3 lg:hidden">
            <a href="tel:+381649055277">
              <button className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-md hover:bg-emerald-400 transition-all sm:w-14 sm:h-14">
                <FaPhoneVolume className="w-5 h-5 text-emerald-600 sm:w-6 sm:h-6" />
              </button>
            </a>

            <button
              onClick={toggleMenu}
              className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-md hover:bg-green-100 transition-all sm:w-14 sm:h-14"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <IoClose className="w-6 h-6 text-green-700 sm:w-7 sm:h-7" />
              ) : (
                <GiHamburgerMenu className="w-6 h-6 text-green-700 sm:w-7 sm:h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-green-700 shadow-2xl transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col py-4 px-4 space-y-1">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                onClick={toggleMenu}
                className="block px-4 py-3 text-lg font-medium text-green-50 rounded-lg hover:bg-green-600 hover:text-white transition"
              >
                {item.name}
              </a>
            </li>
          ))}

          {/* Mobile: Full Info Button */}
          {!isMenuOpen && (
            <li className="pt-2">
              <a href="tel:+381649055277" onClick={toggleMenu}>
                <button className="w-full flex items-center justify-center gap-3 bg-white px-5 py-3 rounded-xl font-semibold shadow-lg hover:bg-emerald-400 transition-all">
                  <FaPhoneVolume
                    size={20}
                    className="text-emerald-600 animate-pulse"
                  />
                  INFORMACIJE
                </button>
              </a>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
