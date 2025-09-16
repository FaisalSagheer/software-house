"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef } from "react";

export const AnimatedText = ({ text, className }) => {
  const containerRef = useRef(null);
  const words = text.split("\n").filter((line) => line.trim() !== "");
  const lineRefs = useRef([]);
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    if (lineRefs.current.length > 0) {
      gsap.from(lineRefs.current, {
        y:100,
        opacity:0,
        duration:1,
        stagger:0.3,
        ease:"back.out",
        scrollTrigger:{
          trigger:containerRef.current,

        }
      });
    }
  });
  return (
    <>
      <div className={className} ref={containerRef}>
        {words.map((line, index) => (
          <span
            key={index}
            className="block tracking-wide leading-relaxed text-pretty"
          >
            {line}
          </span>
        ))}
      </div>
    </>
  );
};
