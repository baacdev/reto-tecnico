"use client";

import { cn } from "@/app/utils/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const services = [
  { name: "Brand stationery", image: "/images/service_01.avif" },
  {
    name: "Product Design",
    image: "/images/service_02.avif",
  },
  { name: "Web Development", image: "/images/service_03.avif" },
  {
    name: "Digital Marketing",
    image: "/images/service_04.avif",
  },
  { name: "Motion Design", image: "/images/service_05.avif" },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState(0);

  return (
    <>
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black">
          What we do?
        </h2>
      </motion.div>

      <div className="bg-white p-15 rounded-3xl">
      <motion.div
        className="flex flex-col md:flex-row md:items-center mb-10 gap-6"
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl md:text-3xl font-bold text-black leading-tight">
          Designed for Innovators. Engineered for Excellence.
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Caelestis vita bonus consequatur adipiscing arbitro volup. Velociter
          sit via repellendus eligendi earum creator cupressus solutio suscipit.
          Turba thalassinus cilicium suscipit ubi cetera studio crudelis bibo.
        </p>
      </motion.div>
      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
        {/* Product image */}
        <motion.div
          className="flex-1 overflow-hidden rounded-2xl"
          transition={{ duration: 0.3 }}
        >
          <motion.img
            key={selectedService}
            src={services[selectedService].image}
            alt={`${services[selectedService].name} showcase`}
            className="w-80 h-auto object-cover rounded-2xl"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
        <motion.div
          className="flex-1 space-y-1"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              className={cn(
                "group flex items-center justify-between py-4 px-4 transition-colors cursor-pointer rounded-3xl",
                selectedService === index ? "bg-gray-100" : "border-gray-200"
              )}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              viewport={{ once: true }}
              onClick={() => setSelectedService(index)}
            >
              <span
                className={`text-lg font-medium transition-colors ${
                  selectedService === index
                    ? "text-black"
                    : "text-black group-hover:text-gray-600"
                }`}
              >
                {service.name}
              </span>
              <ArrowRight
                className={`w-5 h-5 transition-colors ${
                  selectedService === index
                    ? "text-black"
                    : "text-gray-400 group-hover:text-black"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
      </div>
    </>
  );
}
