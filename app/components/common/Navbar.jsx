"use client"
import React, { useEffect, useRef, useState } from "react";
import { NavItems, Socials } from "../../constant";
import { Github, Instagram, Linkedin, Youtube } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Navbar = () => {
  const NavRef = useRef(null);
  const ContactRef = useRef(null);
  const LinksRef = useRef([]);
  const topLineRef = useRef(null);
  const bottomLineRef = useRef(null);
  const tl = useRef(null);
  const [IsOpen, setOpen] = useState(false);
  const Icontl = useRef(null);
  const [showBurger, setBurger] = useState(true);
  useEffect(() => {
    let LastScrollY = window.scrollY;
    const HandleScroll = () => {
      const CurrentScrollY = window.scrollY;

      setBurger(CurrentScrollY <= LastScrollY || CurrentScrollY < 10);
      LastScrollY = CurrentScrollY;
    
    };
    window.addEventListener("scroll", HandleScroll, {
      passive: true,
    });
  }, []);

  useGSAP(() => {
    gsap.set(NavRef.current, { xPercent: 100 });
    gsap.set([LinksRef.current, ContactRef.current], {
      autoAlpha: 0,
      x: -20,
    });
    tl.current = gsap
      .timeline({
        paused: true,
      })
      .to(NavRef.current, {
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
      })
      .to(
        LinksRef.current,
        {
          autoAlpha: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: "power2.out",
        },
        "<"
      )
      .to(
        ContactRef.current,
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.5,
          ease: "power2.out",
        },
        "<+0.2"
        //Starts after 0.2s after prevoius animation
      );
    Icontl.current = gsap
      .timeline({ paused: true })
      .to(topLineRef.current, {
        rotate: 45,
        y: 3.3,
        duration: 0.3,
        ease: "power2.inOut",
      })
      .to(
        bottomLineRef.current,
        {
          rotate: -45,
          y: -3.3,
          duration: 0.3,
          ease: "power2.inOut",
        },
        "<"
      );
  }, []);
  const toggleMenu = () => {
    if (IsOpen) {
      tl.current.reverse();
      Icontl.current.reverse();
    } else {
      tl.current.play();
      Icontl.current.play();
    }
    setOpen(!IsOpen);
  };
  return (
    <>
      <nav
        ref={NavRef}
        className="fixed z-50 flex flex-col justify-between items-center w-full h-full px-10 bg-black text-white/80 uppercase py-18
      gap-y-10 md:w-1/2 md:left-1/2"
      >
        <ul className="flex flex-col text-5xl gap-y-2 md:text-6xl lg:text-8xl">
          {NavItems.map(
            (item, index) => (
              <li key={index} ref={(ele) => (LinksRef.current[index] = ele)}>
                <a
                  href={item.href}
                  className="transition-all duration-300 cursor-pointer hover:text-white"
                >
                  {item.Title}
                </a>
              </li>
            )
          )}
        </ul>
        <div
          className="flex flex-col flex-wrap justify-between gap-8 md:flex-row"
          ref={ContactRef}
        >
          <div className="font-light">
            <ul className="tracking-wider text-white/50">E-Mail</ul>
            <li className="list-none text-xl tracking-widest lowercase text-pretty">
              JhonDoe@gmail.com
            </li>
          </div>
          <ul className="font-light">
            <h2 className="tracking-wider text-white/50">Social Media</h2>
            <li className="flex flex-col flex-wrap md:flex-row gap-x-2">
              <a
                href="/"
                className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300"
              >
                <Instagram />
              </a>
              <a
                href="/"
                className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300"
              >
                <Youtube />
              </a>
              <a
                href="/"
                className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300"
              >
                <Linkedin />
              </a>
              <a
                href="/"
                className="text-sm leading-loose tracking-widest uppercase hover:text-white transition-colors duration-300"
              >
                <Github />
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <div
        onClick={toggleMenu}
        style={
          showBurger
            ? { clipPath: "circle(50% at 50% 50%)" }
            : { clipPath: "circle(0% at 50% 50%)" }
        }
        className="fixed z-50 flex flex-col items-center justify-center gap-1 transition-all duration-300 bg-black 
      rounded-full cursor-pointer w-14 h-14 md:w-20 top-4
      right-10"
      >
        <span
          ref={topLineRef}
          className="block w-8 h-0.5 bg-white rounded-full origin-center"
        ></span>
        <span
          ref={bottomLineRef}
          className="block w-8 h-0.5 bg-white rounded-full origin-center"
        ></span>
      </div>
    </>
  );
};

export default Navbar;
