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
    <body>
      <div className="flex items-center gap-12 text-white bg-neutral-800/60 font-semibold text-2xl px-4 py-6 justify-center">
        {/* Logo */}
        <img
          className="w-24"
          src="https://tridentgym.uk/wp-content/uploads/2023/04/TRIDENT-PNG.png"
          alt="Trident Gym Logo"
        />

        {/* Navigation buttons */}
        <a href="/gyms">
          <button className="cursor-pointer hover:scale-105 transition transform">Gyms</button>
        </a>
        <a href="/supplements">
          <button className="cursor-pointer hover:scale-105 transition transform">Supplements</button>
        </a>
        <a href="/clothing">
          <button className="cursor-pointer hover:scale-105 transition transform">Clothing</button>
        </a>
        <a href="/info">
          <button className="cursor-pointer hover:scale-105 transition transform">Info</button>
        </a>
      </div>


      <div className="flex flex-col items-center justify-center mt-96 ">
        <h1 className="text-white px-1 py-2 rounded-lg text-6xl font-semibold">
          Trident Gym
        </h1>
        <p className="text-white px-1 py-2 rounded-lg text-5xl font-semibold">Award winning Gym</p>
      </div>
     
    </body>
  );
}
