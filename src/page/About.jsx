import React from "react";

const About = () => {
  return (
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen pt-24 md:pt-32 pb-20">
      <section className="max-w-6xl mx-auto px-4 md:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 py-20">
          <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-block">
              <h1
                className="font-poppins font-black text-4xl md:text-5xl lg:text-6xl 
                bg-gradient-to-r from-blue-800 to-cyan-400 bg-clip-text text-transparent 
                drop-shadow-lg leading-tight"
              >
                What Is Fishing?
              </h1>
            </div>

            <div className="space-y-6">
              <p className="font-poppins text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Apa itu fishing? Fishing adalah web platform bagi para pemancing
                untuk
                <span className="font-semibold text-blue-800">
                  berlomba mendapatkan ikan sebanyak-banyaknya
                </span>
                dan menjadi peringkat teratas dengan koleksi ikan terbanyak.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button className="px-8 py-3 bg-gradient-to-r from-blue-800 to-cyan-300 text-white font-semibold text-lg rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  Mulai Berburu
                </button>
                <button className="px-8 py-3 border-2 border-blue-800 text-blue-800 font-semibold text-lg rounded-2xl hover:bg-blue-800 hover:text-white transition-all duration-300">
                  Pelajari Lebih Lanjut
                </button>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl shadow-2xl flex items-center justify-center">
              <div className="text-6xl">🎣</div>
              <p className="absolute -bottom-12 text-xl font-semibold text-gray-600">
                Fishing App
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
