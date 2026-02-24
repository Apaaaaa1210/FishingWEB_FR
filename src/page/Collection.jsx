import React from "react";

const Collection = () => {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen pt-24 md:pt-32 pb-20">
      <section className="max-w-6xl mx-auto px-4 md:px-12 py-20">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 space-y-6">
            <div>
              <h1
                className="font-poppins font-black text-4xl md:text-5xl lg:text-6xl 
                bg-gradient-to-r from-blue-800 to-cyan-400 bg-clip-text text-transparent 
                drop-shadow-lg leading-tight mb-6"
              >
                Your Collection
              </h1>
              <p className="font-poppins text-xl md:text-2xl text-gray-700 leading-relaxed max-w-lg">
                Kamu sangat rajin mancing ya!{" "}
                <span className="font-bold text-blue-800">Hebat!</span>
                <br />
                <span className="text-gray-600">
                  Koleksi ikanmu makin bertambah.
                </span>
              </p>
            </div>

            <button
              className="px-10 py-4 bg-gradient-to-r from-blue-800 to-cyan-400 text-white font-bold text-lg 
              rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Telusuri Koleksi
            </button>
          </div>

          <div className="w-full lg:w-1/2">
            <div
              className="flex flex-wrap gap-3 p-6 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 
              backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 min-h-80"
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-white/40 to-white/70 
                    rounded-2xl shadow-lg hover:shadow-2xl hover:scale-110 hover:from-white/70 
                    transition-all duration-300 cursor-pointer flex items-center justify-center
                    group hover:ring-4 hover:ring-blue-200/50"
                >
                  <span className="text-2xl md:text-3xl opacity-0 group-hover:opacity-100 transition-opacity">
                    🐟
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collection;
