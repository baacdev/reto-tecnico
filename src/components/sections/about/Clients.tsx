"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const clients = [
  { name: "VitalFit", icon: "⚡" },
  { name: "Eleganza", icon: "✦" },
  { name: "NexaTech", icon: "✕" },
  { name: "ZestyBite", icon: "✚" },
  { name: "CozyNest", icon: "✦" },
  { name: "Energetix", icon: "◐" },
  { name: "DigiMinds", icon: "✱" },
  { name: "NestFlow", icon: "✱" },
  { name: "LuxeAura", icon: "✚" },
  { name: "PureGlow", icon: "✦" },
];

export default function Clients() {
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black">
            Latest Clients
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-5 gap-3"
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredClient(client.name)}
              onMouseLeave={() => setHoveredClient(null)}
              className={`
        relative bg-white rounded-2xl p-6 h-45 flex items-center justify-center space-x-4 cursor-pointer
        ${
          hoveredClient === client.name
            ? "text-black"
            : hoveredClient
            ? "text-gray-400/70"
            : "text-gray-400/70 hover:text-black"
        }
      `}
            >
              <motion.div
                className="text-2xl flex-shrink-0"
                animate={{ scale: hoveredClient === client.name ? 1.1 : 1 }}
                transition={{ duration: 0.2 }}
              >
                {client.icon}
              </motion.div>
              <motion.h3
                className="text-2xl font-semibold"
                transition={{ duration: 0.2 }}
              >
                {client.name}
              </motion.h3>
              {[
                "top-2 left-2",
                "top-2 right-2",
                "bottom-2 left-2",
                "bottom-2 right-2",
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className={`absolute w-4 h-4 rounded-full border-2 border-gray-200 bg-gray-100 ${pos}`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: hoveredClient === client.name ? 1 : 0,
                    opacity: hoveredClient === client.name ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
