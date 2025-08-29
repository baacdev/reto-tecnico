"use client";

import { motion } from "framer-motion";
import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex justify-between items-start mb-8 text-3xl text-gray-700 font-bold"
      >
        <div className="text-left">
          <p>Hey there, I&lsquo;m</p>
        </div>
        <div className="text-center">
          <p>Available for</p>
          <p>Freelance Project</p>
        </div>
        <div className="text-right">
          <p>Based in London,</p>
          <p>Working Worldwide</p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-center mb-10"
      >
        <h1 className="text-6xl md:text-8xl lg:text-[210px] font-bold text-black leading-none">
          Mark Richard
        </h1>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative bg-white p-20 rounded-2xl"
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
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-10 left-10 size-10 border-4 border-gray-300 rounded-full"
        />
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          className="absolute top-10 right-10 size-10 border-4 border-gray-300 rounded-full"
        />
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          className="absolute bottom-10 left-10 size-10 border-4 border-gray-300 rounded-full"
        />
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
          className="absolute bottom-10 right-10 size-10 border-4 border-gray-300 rounded-full"
        />
      </motion.div>
    </>
  );
}
