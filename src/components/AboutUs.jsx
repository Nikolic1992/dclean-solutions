import ReactBeforeSliderComponent from "react-before-after-slider-component";
import "react-before-after-slider-component/dist/build.css";
import { BsStars } from "react-icons/bs";

import before from "../assets/before.webp";
import after from "../assets/after.webp";

const beforeImage = { imageUrl: before };
const afterImage = { imageUrl: after };

const AboutUs = () => {
  return (
    <section
      id="o-nama"
      className="relative w-full bg-[#027E43] lg:bg-transparent scroll-mt-24"
    >
      {/* Desktop: Split gradient background */}
      <div
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, #027E43 0%, #027E43 50%, #ffffff 50%, #ffffff 100%)",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col lg:flex-row-reverse">
        {/* TEXT SECTION FIRST ON MOBILE */}
        <div className="w-full lg:w-1/2 flex items-start px-4 py-8 sm:px-6 sm:py-12 lg:items-center lg:py-8 lg:px-12 bg-linear-to-b from-white to-gray-200">
          <div className="w-full max-w-2xl mx-auto lg:mx-0 flex flex-col gap-6">
            {/* Header with Icon */}
            <div className="flex flex-col items-center gap-3 lg:items-start">
              <BsStars className="w-12 h-12 animate-pulse drop-shadow-lg text-[#027E43] lg:w-14 lg:h-14" />
              <h2 className="text-3xl font-bold  tracking-tight sm:text-4xltext-gray-900 lg:text-5xl">
                O NAMA
              </h2>
            </div>

            {/* Introduction Text */}
            <p className="text-base leading-relaxed sm:text-lg lg:text-left text-gray-700 lg:text-xl">
              Porodična firma{" "}
              <span className="font-semibold">DClean Solutions</span>, osnovana
              u{" "}
              <span className="italic font-medium">Februaru 2025. godine</span>,
              pruža{" "}
              <span className="font-semibold">
                pouzdane i kvalitetne usluge
              </span>{" "}
              održavanja prostora.
            </p>

            {/* Services List */}
            <div className="w-full bg-white/10 backdrop-blur-sm rounded-xl p-5 shadow-lg lg:bg-gray-50 lg:p-8">
              <h3 className="text-lg font-semibold  mb-3 sm:text-xltext-gray-900 lg:text-2xl lg:mb-4">
                Naše delatnosti:
              </h3>
              <ul className="space-y-2">
                {[
                  "Čišćenje stambenih zgrada",
                  "Održavanje poslovnih prostora",
                  "Briga o zelenim površinama",
                  "Uslužno košenje travnjaka i dvorišta",
                  "Redovno i vanredno održavanje objekata",
                ].map((service, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-gray-800"
                  >
                    <span className="text-lg mt-0.5 shrink-0 lg:text-[#027E43]">
                      ✓
                    </span>
                    <span className="text-sm font-medium sm:text-base lg:text-lg wrap-break-words">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Closing Statement */}
            <p className="text-base leading-relaxed  sm:text-lg lg:text-left text-gray-700 lg:text-xl">
              Kao <span className="font-semibold">porodična firma</span>,
              poseban akcenat stavljamo na{" "}
              <span className="italic">
                odgovornost, urednost i profesionalan odnos
              </span>
              , sa ciljem da prostori koje održavamo budu{" "}
              <span className="font-semibold lg:text-[#027E43]">
                čisti, uredni i prijatni
              </span>{" "}
              za svakodnevni boravak.
            </p>
          </div>
        </div>

        {/* SLIDER SECTION SECOND ON MOBILE */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:min-h-screen lg:py-16 lg:px-12">
          <div className="w-full max-w-md lg:max-w-xl flex flex-col">
            {/* PRE – POSLE Labels */}
            <div className="flex justify-between mb-4 px-1">
              <span className="text-xl font-bold text-white drop-shadow-lg sm:text-2xl lg:text-3xl">
                PRE
              </span>
              <span className="text-xl font-bold text-white drop-shadow-lg sm:text-2xl lg:text-3xl">
                POSLE
              </span>
            </div>

            {/* Slider Container */}
            <div className="w-full rounded-xl overflow-hidden shadow-2xl lg:hover:scale-[1.02] lg:transition-transform lg:duration-500">
              <ReactBeforeSliderComponent
                firstImage={afterImage}
                secondImage={beforeImage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
