import {
  FaHome,
  FaBuilding,
  FaIndustry,
  FaTools,
  FaTree,
  FaCut,
} from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { IoArrowForward } from "react-icons/io5";

import buildingCleaning from "../assets/building-cleaning.webp";
import officeCleaning from "../assets/office-cleaning.webp";
import greenMaintenance from "../assets/green-maintenance.webp";
import lawnService from "../assets/lawn-service.webp";
import apartmentCleaning from "../assets/apartment-cleaning.webp";
import constructionCleaning from "../assets/construction-work-cleaning.webp";

const servicesData = [
  {
    title: "Čišćenje stanova",
    description:
      "Profesionalno čišćenje stanova uz minimalan napor i maksimalan kvalitet. Naš tim se brine o svakom kutku vašeg doma, uključujući pranje podova, brisanje prašine, čišćenje kuhinjskih i kupatilskih površina.",
    icon: FaHome,
    img: apartmentCleaning,
  },
  {
    title: "Čišćenje/Održavanje zgrada",
    description:
      "Detaljno čišćenje i održavanje stambenih i poslovnih zgrada. Brinemo o zajedničkim prostorijama, hodnicima, stepeništima i liftovima, koristeći ekološke proizvode i moderne metode čišćenja.",
    icon: FaBuilding,
    img: buildingCleaning,
  },
  {
    title: "Čišćenje poslovnih objekata",
    description:
      "Redovno i vanredno čišćenje kancelarija, sala za sastanke i poslovnih prostora. Fokusiramo se na higijenu stolova, podova, kuhinjskih prostora i sanitarnog čvora za produktivan radni ambijent.",
    icon: FaIndustry,
    img: officeCleaning,
  },
  {
    title: "Čišćenje posle građevinskih radova",
    description:
      "Efikasno uklanjanje prašine, krhotina i ostataka materijala nakon renoviranja i gradnje. Naš tim koristi profesionalne alate i proizvode kako bi prostor bio potpuno čist i spreman za upotrebu.",
    icon: FaTools,
    img: constructionCleaning,
  },
  {
    title: "Održavanje zelenih površina",
    description:
      "Košenje, orezivanje živica, čišćenje lišća i održavanje travnjaka, bašti i dvorišta. Brinemo o estetici i zdravlju biljaka, pružamo savete za negu i primenu najboljih praksi održavanja.",
    icon: FaTree,
    img: greenMaintenance,
  },
  {
    title: "Uslužno košenje",
    description:
      "Individualno prilagođeno košenje i održavanje dvorišta kod privatnih kuća. Radimo precizno i efikasno, osiguravajući uredne travnjake i lepo uređena dvorišta tokom cele godine.",
    icon: FaCut,
    img: lawnService,
  },
];

const Services = () => {
  return (
    <section
      id="usluge"
      className="relative w-full min-h-screen bg-linear-to-b from-white to-gray-200  py-12 px-4 sm:py-16 sm:px-6 lg:py-24 overflow-hidden scroll-mt-24"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-30 sm:w-96 sm:h-96" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-30 sm:w-96 sm:h-96" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3 mb-10 sm:gap-4 sm:mb-12 lg:mb-16">
          <BsStars className="w-12 h-12 animate-pulse drop-shadow-lg text-[#027E43] lg:w-14 lg:h-14" />
          <h2 className="text-3xl font-bold text-gray-900 text-center sm:text-4xl lg:text-5xl">
            NAŠE USLUGE
          </h2>
          <p className="text-base text-gray-600 text-center max-w-2xl sm:text-lg lg:text-xl">
            Pružamo širok spektar profesionalnih usluga za vaš dom i poslovni
            prostor
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 ">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
              >
                {/* Background Image Overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ backgroundImage: `url(${service.img})` }}
                />

                {/* Card Content */}
                <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
                  {/* Icon Container */}
                  <div className="flex items-center justify-center w-16 h-16 mb-5 bg-linear-to-br from-[#01bb61] to-[#027E43] rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 sm:w-20 sm:h-20">
                    <Icon className="w-8 h-8 text-white sm:w-10 sm:h-10" />
                  </div>

                  {/* Title - Fixed Height */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 min-h-14 sm:text-2xl sm:min-h-16">
                    {service.title}
                  </h3>

                  {/* Description - Grows to fill space */}
                  <p className="text-sm text-gray-600 leading-relaxed mb-5 grow sm:text-base">
                    {service.description}
                  </p>

                  {/* CTA Link - Always at bottom */}
                  <a href="#kontakt">
                    <button className="flex items-center gap-2 text-[#027E43] font-semibold group-hover:gap-3 transition-all mt-auto hover:cursor-pointer">
                      <span className="text-sm sm:text-base">Saznaj više</span>
                      <IoArrowForward className="w-4 h-4 group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
                    </button>
                  </a>
                </div>

                {/* Bottom Accent Border */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-green-400 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col items-center gap-6 mt-12 sm:mt-16 lg:mt-20">
          <p className="text-base text-gray-600 text-center sm:text-lg">
            Niste pronašli ono što tražite?
          </p>
          <a href="#kontakt">
            <button className="flex items-center justify-center gap-3 w-full h-14 px-6 text-base font-semibold text-white bg-[#027E43] rounded-xl hover:bg-green-600 transition-all hover:cursor-pointer duration-300 shadow-xl hover:shadow-2xl hover:scale-105 sm:h-16 sm:text-lg lg:text-xl">
              <span className="text-base sm:text-lg">
                Kontaktirajte nas za posebne zahteve
              </span>
              <IoArrowForward className="w-5 h-5" />
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
