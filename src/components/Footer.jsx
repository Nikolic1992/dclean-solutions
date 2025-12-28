import React from "react";
import {
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import Logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#027E43] text-white overflow-hidden">
      {/* Main Footer Content */}
      <div className="w-full max-w-7xl mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Company Info */}
          <div className="flex flex-col items-center sm:items-start gap-4 lg:col-span-1">
            <a href="pocetna">
              <img
                src={Logo}
                alt="DClean Solutions logo"
                className="w-24 h-24 bg-white rounded-xl p-2 shadow-lg sm:w-28 sm:h-28"
              />
            </a>
            <p className="text-sm leading-relaxed text-center sm:text-left sm:text-base lg:text-base">
              Profesionalno čišćenje i održavanje koje možete poveriti svom
              prostoru.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center sm:items-start gap-4">
            <h3 className="text-lg font-bold text-white sm:text-xl">
              Brzi Linkovi
            </h3>
            <ul className="flex flex-col gap-2 text-sm sm:text-base">
              <li>
                <a href="#pocetna" className="hover:text-green-300 transition">
                  Početna
                </a>
              </li>
              <li>
                <a href="#usluge" className="hover:text-green-300 transition">
                  Usluge
                </a>
              </li>
              <li>
                <a href="#o-nama" className="hover:text-green-300 transition">
                  O Nama
                </a>
              </li>
              <li>
                <a href="#galerija" className="hover:text-green-300 transition">
                  Galerija
                </a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-green-300 transition">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center sm:items-start gap-4">
            <h3 className="text-lg font-bold text-white sm:text-xl">Kontakt</h3>
            <ul className="flex flex-col gap-3 text-sm sm:text-base">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="w-4 h-4 text-green-300 shrink-0" />
                <a
                  href="tel:+381649055277"
                  className="hover:text-green-300 transition"
                >
                  +381 64 90 55 277
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="w-4 h-4 text-green-300 shrink-0" />
                <a
                  href="mailto:info@dcleansolutions.rs"
                  className="hover:text-green-300 transition break-all"
                >
                  dcleansolutions25@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="w-4 h-4 text-green-300 shrink-0 mt-1" />
                <span className="text-center sm:text-left">
                  Stara Pazova, Srbija
                </span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center sm:items-start gap-4">
            <h3 className="text-lg font-bold text-white sm:text-xl">
              Pratite Nas
            </h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/d_cleaningsolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl hover:bg-white hover:text-green-700 transition-all duration-300 shadow-lg"
                aria-label="Instagram"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.facebook.com/yourpage"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl hover:bg-white hover:text-green-700 transition-all duration-300 shadow-lg"
                aria-label="Facebook"
              >
                <CiFacebook className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/yourpage"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl hover:bg-white hover:text-green-700 transition-all duration-300 shadow-lg"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="w-6 h-6" />
              </a>
            </div>
            <p className="text-xs text-green-200 text-center sm:text-left sm:text-sm">
              Budite u toku sa najnovijim vestima i ponudama!
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full border-t border-green-600">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-12">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <p className="text-sm text-center text-green-200 sm:text-left">
              © {currentYear} DClean Solutions. Sva prava zadržana.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
