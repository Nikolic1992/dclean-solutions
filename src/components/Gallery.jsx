import { useEffect, useRef } from "react";
import { BsStars } from "react-icons/bs";
import { FaCheckCircle } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";

// Import your actual images
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";

const galleryImages = [
  { src: img1, alt: "Čišćenje prostora 1" },
  { src: img2, alt: "Održavanje zgrada 2" },
  { src: img3, alt: "Zelene površine 3" },
  { src: img4, alt: "Profesionalno čišćenje 4" },
  { src: img5, alt: "Održavanje dvorišta 5" },
  { src: img6, alt: "Čišćenje kancelarija 6" },
  { src: img7, alt: "Naši radovi 7" },
];

const achievements = [
  { number: "130+", label: "Završenih projekata" },
  { number: "500+", label: "Zadovoljnih klijenata" },
  { number: "100%", label: "Garancija kvaliteta" },
];

const Gallery = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const scrollWidth = carousel.scrollWidth;
    // eslint-disable-next-line no-unused-vars
    const clientWidth = carousel.clientWidth;
    const items = carousel.children.length;
    let currentIndex = 0;

    const autoScroll = setInterval(() => {
      currentIndex = (currentIndex + 1) % items;
      const scrollPosition = (scrollWidth / items) * currentIndex;

      carousel.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    }, 5000);

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <section
      id="galerija"
      className="relative w-full bg-linear-to-b from-white to-gray-200 overflow-hidden scroll-mt-24"
    >
      {/* Background Decoration */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-emerald-100 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-32">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* LEFT: TEXT SECTION */}
          <div className="w-full lg:w-1/2 flex flex-col gap-8">
            {/* Header */}
            <div className="flex flex-col items-center gap-3 lg:items-start">
              <BsStars className="w-12 h-12 text-green-700 animate-pulse sm:w-14 sm:h-14" />
              <h2 className="text-3xl font-bold text-gray-900 text-center sm:text-4xl lg:text-left lg:text-5xl">
                GALERIJA NAŠIH RADOVA
              </h2>
              <p className="text-base text-gray-600 text-center sm:text-lg lg:text-left lg:text-xl">
                Dokaz naše posvećenosti i stručnosti
              </p>
            </div>

            {/* Description */}
            <p className="text-base leading-relaxed text-gray-700 text-center sm:text-lg lg:text-left">
              Svaki projekat je priča o transformaciji prostora. Od stambenih
              zgrada do poslovnih objekata, naš tim profesionalaca donosi
              čistoću, urednost i sjaj u svaki kutak koji održavamo.
            </p>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2 bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <span className="text-3xl font-bold text-green-700 sm:text-4xl">
                    {achievement.number}
                  </span>
                  <span className="text-sm text-gray-600 text-center sm:text-base">
                    {achievement.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Features List */}
            <div className="flex flex-col gap-3">
              {[
                "Pre i posle transformacije",
                "Profesionalna oprema i tehnike",
                "Ekološki prihvatljivi proizvodi",
                "Zadovoljstvo klijenata garantovano",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <FaCheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                  <span className="text-base text-gray-700 sm:text-lg">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start">
              <a href="#kontakt">
                <button className="flex items-center justify-center gap-3 px-8 py-4 bg-[#027E43] text-white font-semibold rounded-xl shadow-lg hover:bg-green-600 hover:cursor-pointer hover:shadow-xl  transition-all duration-300">
                  <span className="text-base sm:text-lg">
                    Kontaktirajte nas za ponudu
                  </span>
                  <IoArrowForward className="w-5 h-5" />
                </button>
              </a>
            </div>
          </div>

          {/* RIGHT: CAROUSEL SECTION */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <div
              ref={carouselRef}
              className="carousel carousel-center rounded-2xl shadow-2xl bg-white p-4 space-x-4 overflow-x-auto"
            >
              {galleryImages.map((image, index) => (
                <div key={index} className="carousel-item">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="rounded-xl h-80 w-80 object-cover sm:h-96 sm:w-96 lg:h-125 lg:w-125"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
