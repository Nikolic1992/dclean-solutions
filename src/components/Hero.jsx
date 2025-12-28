import { GiVacuumCleaner } from "react-icons/gi";
import { MdConnectWithoutContact } from "react-icons/md";

const Hero = () => {
  return (
    <section
      id="pocetna"
      className="relative w-full min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-100px)] bg-[url('./assets/hero.webp')] bg-cover bg-center overflow-hidden scroll-mt-24"
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-400 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-emerald-400 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 flex flex-col justify-center min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-100px)] px-4 py-8 sm:px-6 sm:py-12 lg:ml-12 lg:px-0 lg:max-w-4xl">
        {/* Introduction */}
        <p className="text-lg font-medium text-green-300 mb-3 sm:text-xl sm:mb-4 lg:text-2xl lg:mb-6">
          Profesionalne usluge za vaš dom i poslovni prostor.
        </p>

        {/* Main Heading */}
        <header className="mb-6 sm:mb-8">
          <h1 className="text-4xl font-bold leading-tight text-white mb-4 sm:text-5xl sm:mb-6 lg:text-6xl lg:leading-tight">
            Pouzdano | Efikasno |{" "}
            <span className="text-green-400 animate-pulse">Profesionalno</span>
          </h1>
          <p className="text-base text-gray-200 leading-relaxed sm:text-lg lg:text-xl lg:max-w-2xl">
            Pružamo profesionalne usluge čišćenja, održavanja kancelarija i
            zelenih površina – efikasno, sigurno i po meri vaših potreba.
          </p>
        </header>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:gap-5">
          <a href="#kontakt" className="w-full lg:w-auto">
            <button className="group flex items-center justify-center gap-3 w-full h-14 px-6 text-base font-semibold text-white bg-[#027E43] rounded-xl hover:bg-green-600 transition-all hover:cursor-pointer duration-300 shadow-xl hover:shadow-2xl hover:scale-105 sm:h-16 sm:text-lg lg:w-80 lg:text-xl">
              <MdConnectWithoutContact className="w-6 h-6 group-hover:rotate-12  transition-transform sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
              Kontaktirajte nas
            </button>
          </a>

          <a href="#usluge" className="w-full lg:w-auto">
            <button className="group flex items-center justify-center gap-3 w-full h-14 px-6 text-base font-semibold text-white bg-white/10 backdrop-blur-md rounded-xl border-2 border-white/50 hover:bg-white hover:text-[#027E43] hover:border-white transition-all hover:cursor-pointer duration-300 shadow-xl hover:shadow-2xl hover:scale-105 sm:h-16 sm:text-lg lg:w-80 lg:text-xl">
              <GiVacuumCleaner className="w-6 h-6 group-hover:rotate-12  transition-transform sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
              Usluge koje pružamo
            </button>
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-col gap-6 mt-8 sm:mt-10 lg:mt-12">
          {/* Customer Count */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-green-400 to-green-600 border-2 border-white shadow-lg sm:w-12 sm:h-12" />
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-emerald-400 to-emerald-600 border-2 border-white shadow-lg sm:w-12 sm:h-12" />
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-teal-400 to-teal-600 border-2 border-white shadow-lg sm:w-12 sm:h-12" />
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-400 to-cyan-600 border-2 border-white shadow-lg sm:w-12 sm:h-12" />
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-green-500 to-emerald-700 border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold sm:w-12 sm:h-12 sm:text-sm">
                500+
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-white sm:text-xl">
                500+ Zadovoljnih Klijenata
              </span>
              <span className="text-sm text-gray-300">
                Pouzdanost koju preporučuju
              </span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
            <div className="flex flex-col gap-1 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <span className="text-2xl font-bold text-green-400 sm:text-3xl">
                130+
              </span>
              <span className="text-xs text-gray-300 sm:text-sm">
                Uspešnih projekata
              </span>
            </div>
            <div className="flex flex-col gap-1 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <span className="text-2xl font-bold text-green-400 sm:text-3xl">
                24/7
              </span>
              <span className="text-xs text-gray-300 sm:text-sm">
                Dostupni za vas
              </span>
            </div>
            <div className="flex flex-col gap-1 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 col-span-2 sm:col-span-1">
              <span className="text-2xl font-bold text-green-400 sm:text-3xl">
                100%
              </span>
              <span className="text-xs text-gray-300 sm:text-sm">
                Garancija kvaliteta
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/70 uppercase tracking-wider">
          Skroluj dole
        </span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
