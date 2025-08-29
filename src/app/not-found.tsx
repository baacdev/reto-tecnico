"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-[200px] md:text-[300px] font-bold text-black leading-none mb-8">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-black mb-4">
            Oops... Something went wrong.
          </h2>
          <p className="text-gray-600 text-lg mb-12 max-w-md mx-auto">
            We can&lsquo;t find the page you&lsquo;re looking for.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Return Home
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
