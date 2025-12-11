import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <body className="bg-gray-900">
      <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-12 text-white bg-neutral-800/60 font-semibold text-lg sm:text-2xl px-4 py-4 sm:py-6 justify-center">
        {/* Logo */}
        <img
          className="w-20 sm:w-24"
          src="https://tridentgym.uk/wp-content/uploads/2023/04/TRIDENT-PNG.png"
          alt="Trident Gym Logo"
        />

        {/* Navigation buttons */}
        <div className="flex gap-6 sm:gap-12">
          <a href="/gyms">
            <button className="cursor-pointer hover:scale-105 transition transform px-2">Gyms</button>
          </a>
          <a href="/supplements">
            <button className="cursor-pointer hover:scale-105 transition transform px-2">Supplements</button>
          </a>
          <a href="/clothing">
            <button className="cursor-pointer hover:scale-105 transition transform px-2">Clothing</button>
          </a>
          <a href="/info">
            <button className="cursor-pointer hover:scale-105 transition transform px-2">Info</button>
          </a>
        </div>
      </div>
      
      <div className="text-center px-4">
        <div className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold mt-6 sm:mt-8">
          Too much Variety and Choice
        </div>
        <div className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mt-3 sm:mt-4">
          Perfect for everyone
        </div>
      </div>

      <div className="mx-4 sm:mx-8 md:mx-12 lg:mx-auto lg:max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 items-stretch gap-4 sm:gap-6 md:gap-8 lg:gap-12 text-white font-semibold text-base sm:text-lg md:text-xl mt-6 sm:mt-8 md:mt-12 lg:mt-24">
        {/* 1st gym */}
        <div className="bg-neutral-500/50 p-4 rounded-lg flex flex-col h-full relative">
          {/* "New!" badge in top-left corner */}
          <div className="absolute -top-2 -left-2 z-10">
            <div className="relative">
              <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full -rotate-12 transform origin-center">
                New!
              </div>
            </div>
          </div>
          
          <div className="flex-1 pt-6">
            <h1 className="text-lg sm:text-xl mb-2">
              Bridgewater
            </h1>
            <p className="text-xs sm:text-sm mb-3">
              Offering an extensive range of amazing equipment and facilities, including sauna, Boxing ring And Supplement store.
            </p>
          </div>
          <div className="mt-auto">
            <div className="grid grid-cols-1 gap-2 hover:scale-105 transition">
              <a href="/bridgwater">   
                <span className="bg-green-600/60 text-white text-xs font-semibold px-3 py-2 rounded-full text-center block truncate">
                  Read More
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* 2nd gym */}
        <div className="bg-neutral-500/50 p-4 rounded-lg flex flex-col h-full relative">
          {/* "New!" badge in top-left corner */}
          <div className="absolute -top-2 -left-2 z-10">
            <div className="relative">
              <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full -rotate-12 transform origin-center">
                New!
              </div>
            </div>
          </div>
          
          <div className="flex-1 pt-6">
            <h1 className="text-lg sm:text-xl mb-2">
              Weston-super-Mare
            </h1>
            <p className="text-xs sm:text-sm mb-3">
              Offering an extensive range of amazing new equipment and facilities, including sauna, steam room, ice bath, and MMA cage.
            </p>
          </div>
          <div className="mt-auto">
            <div className="grid grid-cols-1 gap-2 hover:scale-105 transition">
              <a href="/wsm">   
                <span className="bg-green-600/60 text-white text-xs font-semibold px-3 py-2 rounded-full text-center block truncate">
                  Read More
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* 3rd gym */}
        <div className="bg-neutral-500/50 p-4 rounded-lg flex flex-col h-full relative">
          {/* "New!" badge in top-left corner */}
          <div className="absolute -top-2 -left-2 z-10">
            <div className="relative">
              <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full -rotate-12 transform origin-center">
                New!
              </div>
            </div>
          </div>
          
          <div className="flex-1 pt-6">
            <h1 className="text-lg sm:text-xl mb-2">
              Plymouth
            </h1>
            <p className="text-xs sm:text-sm mb-3">
              Dedicated to helping you achieve your fitness goals in a supportive and modern environment
            </p>
          </div>
          <div className="mt-auto">
            <div className="grid grid-cols-1 gap-2 hover:scale-105 transition">
              <a href="/plymouth">   
                <span className="bg-green-600/60 text-white text-xs font-semibold px-3 py-2 rounded-full text-center block truncate">
                  Read More
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* 4th gym */}
        <div className="bg-neutral-500/50 p-4 rounded-lg flex flex-col h-full relative">
          {/* "New!" badge in top-left corner */}
          <div className="absolute -top-2 -left-2 z-10">
            <div className="relative">
              <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full -rotate-12 transform origin-center">
                New!
              </div>
            </div>
          </div>
          
          <div className="flex-1 pt-6">
            <h1 className="text-lg sm:text-xl mb-2">
              Yeovil
            </h1>
            <p className="text-xs sm:text-sm mb-3">
              One of our newest location is more than just a gym. It's a high-performance, results-driven space built for lifters, fighters, fitness fanatics
            </p>
          </div>
          <div className="mt-auto">
            <div className="grid grid-cols-1 gap-2 hover:scale-105 transition">
              <a href="/yeovil">   
                <span className="bg-green-600/60 text-white text-xs font-semibold px-3 py-2 rounded-full text-center block truncate">
                  Read More
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* 5th gym */}
        <div className="bg-neutral-500/50 p-4 rounded-lg flex flex-col h-full relative">
          {/* "New!" badge in top-left corner */}
          <div className="absolute -top-2 -left-2 z-10">
            <div className="relative">
              <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full -rotate-12 transform origin-center">
                New!
              </div>
            </div>
          </div>
          
          <div className="flex-1 pt-6">
            <h1 className="text-lg sm:text-xl mb-2">
              Liverpool
            </h1>
            <p className="text-xs sm:text-sm mb-3">
              One of our newest location is more than just a gym. It's a high-performance, results-driven space built for lifters, fighters, fitness fanatics
            </p>
          </div>
          <div className="mt-auto">
            <div className="grid grid-cols-1 gap-2 hover:scale-105 transition">
              <a href="/liverpool">   
                <span className="bg-green-600/60 text-white text-xs font-semibold px-3 py-2 rounded-full text-center block truncate">
                  Read More
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </body>
  );
}