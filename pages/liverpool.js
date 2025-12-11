import Image from "next/image";

export default function Home() {
  return (
    <body className="bg-gray-900">
      <div className="flex items-center gap-8 sm:gap-12 text-white bg-neutral-800/60 font-semibold text-lg sm:text-2xl px-4 py-4 sm:py-6 justify-center">
        {/* Logo */}
        <img
          className="w-20 sm:w-24"
          src="https://tridentgym.uk/wp-content/uploads/2023/04/TRIDENT-PNG.png"
          alt="Trident Gym Logo"
        />

        {/* Navigation buttons */}
        <div className="flex items-center gap-4 sm:gap-8">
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


      <div className="flex mt-8 sm:mt-12 flex-col md:flex-row gap-6 md:gap-8 p-4 md:p-8">
        {/* Left side - Text */}
        <div className="md:w-1/2 flex flex-col justify-center bg-white/20 p-6 rounded-lg">
          <h1 className="text-white mb-4 md:mb-6 text-3xl md:text-6xl font-semibold">
            Liverpool Gym
          </h1>
          <div className="text-white text-base md:text-xl font-medium space-y-4">
            <p>Opened September 2025. One of our newest location is more than just a gym. It's a high-performance, results-driven space built for lifters, fighters, fitness fanatics, and anyone ready to level up.</p>
            
            <p>Here's what to expect at Trident Gym Liverpool:</p>
            
            <ul className="space-y-2 list-disc pl-5">
              <li>Elite training facilities with cutting-edge strength machines, free weights, and cardio zones</li>
              <li>Powerlifting platforms and functional fitness areas</li>
              <li>Sauna to aid in recovery and relaxation</li>
              <li>Cryotherapy chamber for next-level recovery and performance</li>
              <li>Live DJ events, monthly challenges, and exclusive member experiences</li>
              <li>24/7 access so you can train on your schedule</li>
              <li>Prime Liverpool location with easy access and on-site parking</li>
            </ul>
          </div>
        </div>
        
        {/* Right side - Map */}
        <div className="md:w-1/2 h-64 md:h-[400px] rounded-lg shadow-lg overflow-hidden mt-4 md:mt-0">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2492.36257243568!2d-2.9612754222295434!3d51.34124317177605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4871f900378143bf%3A0xa7766a0f3a00863b!2sTrident%20Gym%20Weston-super-mare!5e0!3m2!1sen!2suk!4v1765467687083!5m2!1sen!2suk"
            className="w-full h-full"
            allowFullScreen
            loading="lazy"
            title="Bridgewater Gym Location"
          >
          </iframe>
        </div>
      </div>
 
      <div className="flex mt-8 md:mt-12 flex-col md:flex-row gap-6 md:gap-8 p-4 md:p-8">
        {/* Left side - Pricing */}
        <div className="md:w-1/2 flex flex-col justify-center bg-white/20 p-6 rounded-lg">
          <h1 className="text-white mb-6 text-3xl md:text-6xl font-semibold">
            Costs - JOIN NOW
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {/* Single Membership */}
            <div className="text-white text-base md:text-lg font-medium space-y-1">
              <div className="font-bold text-lg md:text-xl mb-2">Single Membership</div>
              <div>Single Monthly DD - £40</div>
              <div>Off Peak DD - £35</div>
              <div>Student DD - £35</div>
              <div>12 Months Upfront - £400</div>
            </div>
            
            {/* Couple Membership */}
            <div className="text-white text-base md:text-lg font-medium space-y-1">
              <div className="font-bold text-lg md:text-xl mb-2">Couple Membership</div>
              <div>Couples Monthly DD - £70</div>
              <div>12 Months Upfront - £700</div>
            </div>
            
            {/* Pay As You Go */}
            <div className="text-white text-base md:text-lg font-medium space-y-1">
              <div className="font-bold text-lg md:text-xl mb-2">Pay As You Go</div>
              <div>Day Pass - £7</div>
              <div>Week Pass - £25</div>
              <div>1 Month Single - £50</div>
              <div>1 Month Couple - £80</div>
            </div>
          </div>
          
          <p className="text-white text-sm md:text-base mt-4 md:mt-6">* Off peak hours: (5am-3pm only)</p>

          <a className="flex justify-center mt-4 md:mt-6" href="https://secure9.clubwise.com/tridentfitness/pos.asp">
            <button className="text-black text-lg md:text-xl bg-white px-4 md:px-6 py-2 md:py-3 rounded-lg font-medium hover:bg-gray-100 transition">
              Join Now!
            </button>
          </a>
        </div>
        
        {/* Right side - Image */}
        <div className="md:w-1/2 h-64 md:h-[400px] rounded-lg shadow-lg overflow-hidden mt-4 md:mt-0">
          <img
            src="/Screenshot 2025-12-11 154338.png"
            className="w-full h-full object-cover"
            alt="Gym interior"
          />
        </div>
      </div>
    </body>
  );
}