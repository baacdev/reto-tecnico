"use client";

import { motion } from "framer-motion";
import { reviews } from "@/data/reviews";
import Image from "next/image";

const duplicatedReviews = [...reviews, ...reviews];

export default function Reviews() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black">
          Clients Reviews
        </h2>
      </motion.div>
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {duplicatedReviews.map((review, index) => (
            <motion.div
              key={`${review.id}-${index}`}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex-shrink-0 w-80 md:w-96"
            >
              <div className="text-4xl text-gray-300 mb-4 font-serif">&lsquo;</div>
              <p className="text-gray-700 text-base leading-relaxed mb-8 min-h-[120px]">
                {review.text}
              </p>
              <div className="flex items-center gap-4">
                <Image
                  height={48}
                  width={48}
                  src={review.avatar || "/placeholder.svg"}
                  alt={review.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    {review.author}
                  </h4>
                  <p className="text-gray-600 text-sm">{review.position}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
}
