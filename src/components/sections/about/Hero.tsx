"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Briefcase, Smile, Heart } from "lucide-react";
import { motion } from "framer-motion";

const statistics = [
  { title: "Years Experience", value: 8, icon: Briefcase, suffix: "+" },
  { title: "Projects Completed", value: 59, icon: Smile, suffix: "+" },
  { title: "Agencies Worked With", value: 11, icon: Heart, suffix: "+" },
];

function AnimatedCounter({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let startTime: number;
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min(
              (currentTime - startTime) / (duration * 1000),
              1
            );
            const easeOut = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOut * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <motion.span
      ref={ref}
      className="text-6xl md:text-7xl font-bold text-black"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {count}
      {suffix}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <>
      {/* Hero Title */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-7xl md:text-8xl lg:text-[270px] font-bold text-black leading-none">
          About Me
        </h1>
      </motion.div>

      {/* Hero Image */}
      <motion.div
        className="relative bg-white p-20 rounded-2xl"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="relative overflow-hidden rounded-full">
          <Image
            src="/images/main-img.avif"
            alt="Persona"
            width={1000}
            height={600}
            className="object-cover w-full h-auto rounded-full"
            priority
          />
        </div>

        {/* Bordes animados flotantes */}
        {[
          "top-10 left-10",
          "top-10 right-10",
          "bottom-10 left-10",
          "bottom-10 right-10",
        ].map((pos, i) => (
          <motion.span
            key={i}
            className={`absolute ${pos} size-10 border-4 border-gray-300 rounded-full`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </motion.div>

      {/* Statistics */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {statistics.map((stat) => (
          <motion.div
            key={stat.title}
            className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
            }}
          >
            <h3 className="text-lg font-medium text-gray-900 mb-8">
              {stat.title}
            </h3>
            <div className="flex items-center justify-between">
              <stat.icon className="w-8 h-8 text-gray-700" strokeWidth={1.5} />
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                duration={2}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </>
  );
}
