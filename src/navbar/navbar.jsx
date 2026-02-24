import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const navbarRef = useRef(null);
  const [active, setActive] = useState("Home");
  const navigate = useNavigate();
  const location = useLocation();

  useGSAP(
    () => {
      let ctx = gsap.context(() => {
        gsap.set(navbarRef.current, { yPercent: 0 });

        let tl = gsap.timeline();
        tl.from(navbarRef.current, {
          yPercent: -100,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });

        let navbarShowAnim = gsap
          .from(navbarRef.current, {
            yPercent: -100,
            paused: true,
            duration: 0.4,
            ease: "power2.out",
          })
          .progress(1);
      });
      return () => ctx.revert();
    },
    { scope: navbarRef },
  );

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const updateActiveSections = () => {
      const scrollY = window.pageYOffset;
      const navbarHeight = 80;
      let current = "Home";

      for (let section of sections) {
        const sectionTop = section.offsetTop - navbarHeight;
        const sectionHeight = section.clientHeight;
        if (
          scrollY >= sectionTop - 100 &&
          scrollY < sectionTop + sectionHeight - 100
        ) {
          current = section.getAttribute("id");
          break;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", updateActiveSections);
    updateActiveSections();
    return () => window.removeEventListener("scroll", updateActiveSections);
  }, []);

  useEffect(() => {
    if (location.pathname === "/") {
      setActive("Home");
    }
  }, [location.pathname]);

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNav = (item) => {
    setActive(item);
    if (location.pathname === "/") {
      scrollTo(item);
    } else {
      navigate("/");
      setTimeout(() => scrollTo(item), 300);
    }
  };

  return (
    <div
      ref={navbarRef}
      className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md pt-5"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <nav className="shadow-lg rounded-2xl px-6 py-4 border border-white/50">
          <div className="flex items-center justify-between font-poppins">
            <h2 className="font-bold text-2xl text-blue-800 tracking-wide">
              Fishing
            </h2>

            <div className="flex items-center gap-9 text-gray-900 font-semibold">
              {["Home", "About", "Collection", "Spot"].map((item) => (
                <button
                  key={item}
                  onClick={() => handleNav(item)}
                  className={`relative transition-all duration-300 hover:text-blue-800 cursor-pointer ${
                    active === item
                      ? "text-blue-800 after:absolute after:-bottom-2 after:left-0 after:w-full after:h-[2px] after:bg-blue-800 after:rounded-full"
                      : ""
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleNav("Contact")}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-800 to-cyan-300 text-white text-sm font-semibold shadow-md hover:scale-105 transition-all duration-300"
            >
              Peringkat
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
