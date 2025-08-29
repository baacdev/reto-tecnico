"use client";

import { motion } from "framer-motion";

export default function Approach() {
  const processSteps = [
    {
      number: "01",
      title: "Discovery & Research",
      description:
        "Targum asporto climentarius decipio curia aptus terebro ara. Tubineus ceno amplexus animi depromo terebro. Soluto pecto pecus adaugeo.",
    },
    {
      number: "02",
      title: "Strategy & Planning",
      description:
        "Similique tam defungo. Quos tamisium cuppedia auxilium theca spoliatio. Delinquo comburo votum veniam demulceo.",
    },
    {
      number: "03",
      title: "Discovery & Research",
      description:
        "Creber aptus tondeo amaritudo claudeo. Verecundia balulus cui adaugeo aliatus. Quas tandem result is laudantium agnitio conculco terror.",
    },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-16">
          My Approach
        </h2>
      </motion.div>

      <div className="bg-white p-8 rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-4xl font-bold text-black leading-tight">
              Crafted for <br />
              Visionaries. Built <br />
              for Impact.
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-700 text-lg leading-relaxed">
              Inspira vita, un camino hacia el éxito. Rápidamente, el destino se
              revela, guiando a los creadores hacia soluciones innovadoras. La
              comunidad creativa florece, donde cada idea se convierte en una
              obra maestra.
            </p>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              viewport={{ once: true }}
              className="space-y-4 border-b-2 border-gray-300 pb-6"
            >
              <div className="text-gray-400 text-lg font-medium">
                ({step.number})
              </div>
              <h4 className="text-2xl font-bold text-black">{step.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
