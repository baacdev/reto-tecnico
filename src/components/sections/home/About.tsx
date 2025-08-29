"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";

const portfolioImages = [
  {
    id: 1,
    src: "/images/carrusel-01.avif",
    alt: "Abstract Design 1",
  },
  { id: 2, src: "/images/carrusel-02.avif", alt: "UI Design" },
  { id: 3, src: "/images/carrusel-03.avif", alt: "Digital Art" },
  { id: 4, src: "/images/carrusel-04.avif", alt: "Product Design" },
  { id: 5, src: "/images/carrusel-05.avif", alt: "Nature Pattern" },
  { id: 6, src: "/images/carrusel-06.avif", alt: "Crystal Design" },
  { id: 7, src: "/images/carrusel-07.avif", alt: "Isometric Design" },
  { id: 8, src: "/images/carrusel-08.avif", alt: "Geometric Art" },
];

const duplicatedImages = [...portfolioImages, ...portfolioImages];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.scrollWidth / 2);
    }
  }, []);
  return (
    <>
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-4 text-xl font-semibold text-black bg-white mb-8 py-2.5 px-6 rounded-full">
          <span>ABOUT ME</span>
          <span className="size-2 bg-gray-400 rounded-full"></span>
          <span>ABOUT ME</span>
        </div>
        <div className="max-w-5xl mx-auto">
          <p className="text-xl md:text-2xl lg:text-4xl font-semibold text-black">
            A passionate designer, developer, and problem-solver dedicated to
            crafting meaningful digital experiences. With 10 years of experience
            in the creative industry, I specialize in blending aesthetics with
            functionality to create designs that are not only visually stunning
            but also user-friendly and impactful.
          </p>
        </div>
      </div>
      <div className="relative overflow-hidden">
        <motion.div
          ref={containerRef}
          className="flex gap-6"
          animate={{ x: [0, -width] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {duplicatedImages.map((image, index) => (
            <div
              key={`${image.id}-${index}`}
              className="flex-shrink-0 w-72 h-48 rounded-2xl overflow-hidden"
            >
              <Image
                height={192}
                width={288}
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
}
