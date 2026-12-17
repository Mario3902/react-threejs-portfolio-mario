import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { navLinks } from "../constants";
import { logo } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 100);
      if (y > lastScrollY.current && y > 120) {
        setHidden(true);
        setToggle(false);
      } else if (y < lastScrollY.current || y <= 120) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-300 ease-out sm:px-6 sm:pt-4 ${
        hidden ? "-translate-y-[130%] opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div
        className={`relative mx-auto flex w-full max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-white/10 bg-primary/90 shadow-card backdrop-blur-xl"
            : "border-white/10 bg-primary/55 shadow-[0_8px_30px_rgba(0,0,0,0.28)] backdrop-blur-md"
        }`}
      >
        <Link
          to='/'
          translate='no'
          className='notranslate flex min-w-0 items-center gap-2'
          aria-label='Mário Fernandes — início'
          onClick={() => {
            setActive("");
            setToggle(false);
            setHidden(false);
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt='' className='h-10 w-auto max-w-[76px] shrink-0 object-contain' />
          <motion.span
            translate='no'
            className='notranslate block whitespace-nowrap bg-gradient-to-r from-[#915EFF] to-[#00BFFF] bg-clip-text text-[22px] font-bold leading-none text-transparent sm:text-[26px]'
            style={{ fontFamily: "'Dancing Script', cursive" }}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {"</"}Mário Fernandes{">"}
          </motion.span>
        </Link>

        <ul className='hidden items-center gap-1 rounded-xl border border-white/10 bg-white/5 p-1 xl:flex'>
          {navLinks.map((nav, index) => (
            <motion.li
              key={nav.id}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <a
                href={`#${nav.id}`}
                className={`block rounded-lg px-3 py-2 text-[14px] font-medium transition-all duration-300 xl:px-4 xl:text-[15px] ${
                  active === nav.title
                    ? "bg-white/10 text-white"
                    : "text-secondary hover:bg-white/5 hover:text-white"
                }`}
                onClick={() => setActive(nav.title)}
              >
                {nav.title}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className='flex items-center xl:hidden'>
          <button
            type='button'
            aria-label={toggle ? "Fechar menu" : "Abrir menu"}
            aria-expanded={toggle}
            onClick={() => setToggle((prev) => !prev)}
            className='relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-colors duration-300 hover:bg-white/10'
          >
            <span
              className={`absolute h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                toggle ? "rotate-45" : "-translate-y-1.5"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded-full bg-white transition-all duration-200 ${
                toggle ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                toggle ? "-rotate-45" : "translate-y-1.5"
              }`}
            />
          </button>

          <AnimatePresence>
            {toggle && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className='absolute right-0 top-[calc(100%+0.6rem)] z-20 w-52 overflow-hidden rounded-2xl border border-white/10 bg-primary/95 p-2 shadow-card backdrop-blur-xl'
              >
                <ul className='flex flex-col gap-1'>
                  {navLinks.map((nav) => (
                    <li key={nav.id}>
                      <a
                        href={`#${nav.id}`}
                        onClick={() => {
                          setToggle(false);
                          setActive(nav.title);
                        }}
                        className={`block rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors duration-300 ${
                          active === nav.title
                            ? "bg-white/10 text-white"
                            : "text-secondary hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {nav.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
