import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Home() {
  const h1Ref = useRef(null);
  const pRef = useRef(null);

  useGSAP(() => {
    gsap.from(h1Ref.current, {
      y: 80,
      opacity: 0,
      scale: 0.9,
      duration: 1,
      ease: "power3.out",
    });

    gsap.from(pRef.current, {
      x: 50,
      opacity: 0,
      duration: 1,
      delay: 0.3,
      ease: "power2.out",
    });

    gsap.from(".hero-image", {
      y: 60,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: "power3.out",
    });
  });
  return (
    <div className="bg-white min-h-screen pt-24 md:pt-20 pb-20 flex flex-col lg:flex-row items-center justify-between gap-12 px-4 md:px-12">
      <div className="flex-shrink-0 w-full lg:w-1/2 order-2 lg:order-1">
        <div className="flex justify-start">
          <img
            src="./src/assets/mancing.png"
            alt="Mancing"
            className="w-full max-w-2xl h-80 lg:h-[450px] xl:h-[550px] object-contain rounded-3xl "
          />
        </div>
      </div>

      <section id="Home" className="w-full lg:w-1/2 order-1 lg:order-2">
        <div className="flex flex-col p-6 md:p-12 max-w-xl text-center lg:text-left">
          <h1
            ref={h1Ref}
            className="font-poppins font-black text-4xl md:text-6xl lg:text-7xl mb-4 md:mb-4 leading-tight 
    bg-gradient-to-r from-blue-800 to-cyan-300 bg-clip-text text-transparent 
    overflow-hidden tracking-tight drop-shadow-lg"
            style={{ WebkitBackgroundClip: "text" }}
          >
            Fishing
          </h1>

          <p
            ref={pRef}
            className="font-poppins font-semibold text-lg md:text-xl text-gray-700 max-w-md mx-auto -mt-4 lg:mx-0 bg-white/90 px-1 py-2 rounded-lg "
          >
            Temukan ikan lainnya dan spot mancing yang mantap
          </p>
        </div>
        <div className="flex ml-12 -mt-9">
          <button className="font-poppins font-bold bg-blue-800 px-6 py-3 rounded-lg border border-gray-300 hover:border-blue-400 hover:bg-blue-600 transition duration-300 shadow-sm text-white">
            Ayo Mulai!
          </button>
        </div>
      </section>
      <section></section>
    </div>
  );
}
export default Home;
