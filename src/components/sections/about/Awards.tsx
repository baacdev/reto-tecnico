"use client";

import { motion } from "framer-motion";

const awards = [
  {
    number: "01",
    title: "10x Featured Project",
    organization: "BEHANCE",
  },
  {
    number: "02",
    title: "Creator of the Year",
    organization: "CREATIVE AWARDS",
  },
  {
    number: "03",
    title: "7x Best Website Award",
    organization: "CSSDA",
  },
  {
    number: "04",
    title: "2025 Rising Star",
    organization: "WEBFLOW COMMUNITY",
  },
  {
    number: "05",
    title: "Excellence in UX Design",
    organization: "DESIGN LEADERS SUMMIT",
  },
  {
    number: "06",
    title: "Innovation in Digital Design",
    organization: "FWA",
  },
];

export default function Awards() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold text-black">
            Awards
          </h2>
        </motion.div>
        <div className="space-y-4">
          {awards.map((award, index) => (
            <motion.div
              key={award.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="text-gray-500 text-lg font-medium min-w-[60px]">
                  ({award.number})
                </div>
                <div className="flex-1 text-left pl-20">
                  <h3 className="text-xl md:text-2xl font-bold text-black">
                    {award.title}
                  </h3>
                </div>
                <div className="text-gray-600 text-sm md:text-base font-medium text-right min-w-[120px]">
                  {award.organization}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
