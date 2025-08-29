"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-10 relative overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-9 p-6 rounded-3xl bg-white">
        <motion.div
          className="flex justify-between items-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex gap-8">
            <motion.a
              href="https://www.instagram.com/"
              target="_blank"
              className="text-gray-700 hover:text-black transition-colors hover:underline"
            >
              Instagram
            </motion.a>
            <motion.a
              href="https://x.com/"
              target="_blank"
              className="text-gray-700 hover:text-black transition-colors hover:underline"
            >
              X.com
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/"
              target="_blank"
              className="text-gray-700 hover:text-black transition-colors hover:underline"
            >
              LinkedIn
            </motion.a>
          </div>

          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-700 hover:text-black transition-colors group cursor-pointer"
          >
            Back To Top
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>
        <div className="text-center mb-16 relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-96 h-96 md:w-[800px] md:h-[300px] rounded-full bg-gray-200/50"></div>
          </div>

          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-black leading-none">
                Let&lsquo;s Work
                <br />
                Together
              </h2>

              <motion.button
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 bg-black/80 text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors group text-sm md:text-base cursor-pointer"
                whileTap={{ scale: 0.95 }}
              >
                Book a Free Strategy Call
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="text-gray-600 text-sm">
            Designed by{" "}
            <motion.a
              href="https://webflow.com/templates/designers/maven-flow"
              target="_blank"
              className="underline hover:text-black transition-colors"
            >
              Mavenflow
            </motion.a>
            {" | "}
            <Link
              href="/template-info/license"
              className="underline hover:text-black transition-colors"
            >
              license
            </Link>
          </div>

          <nav className="flex gap-8">
            <Link href="/">home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About us</Link>
            <Link href="/blogs">Blog</Link>
          </nav>
        </motion.div>
      </div>
    </footer>
  );
}
