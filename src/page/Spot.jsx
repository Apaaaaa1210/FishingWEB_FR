import React from "react";
import CircularGallery from "../component/ogl";

const Spot = () => {
  return (
    <div style={{ height: "600px", position: "relative" }}>
      <div className="flex justify-center text-center ">
        <div
          className="font-bold text-5xl bg-gradient-to-r from-blue-800 to-cyan-300 bg-clip-text text-transparent 
    overflow-hidden tracking-tight drop-shadow-lg"
        >
          {" "}
          Spot Mancing
        </div>
      </div>
      <CircularGallery
        bend={3}
        textColor="ffffff"
        borderRadius={0.05}
        scrollEase={0.02}
        scrollSpeed={2}
      />
    </div>
  );
};

export default Spot;
