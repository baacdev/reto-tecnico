"use client";

import { motion } from "framer-motion";

const jobExperience = [
  {
    company: "Brightline Creative",
    position: "Visual Designer",
    period: "Aug 2016 – Feb 2018",
  },
  {
    company: "Mavenflow Agency",
    position: "Lead Designer",
    period: "Jan 2021 – Jan 2022",
  },
  {
    company: "Driven Design Co.",
    position: "Senior UI/UX Designer",
    period: "Mar 2018 – Dec 2020",
  },
  {
    company: "Self-Employed",
    position: "Freelance designer",
    period: "Jan 2023 – Present",
  },
];

export default function JobExperience() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black">
          Job Experience
        </h2>
      </motion.div>
      <div className="bg-white rounded-2xl p-15 grid grid-cols-1 md:grid-cols-2 gap-20">
        {jobExperience.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex justify-between items-start space-x-4 border-b border-gray-300 pb-4"
          >
            <h3 className="text-2xl font-bold text-black flex-shrink-0">
              {job.company}
            </h3>
            <div className="flex flex-col text-right">
              <p className="text-lg text-gray-800 font-medium">
                {job.position}
              </p>
              <p className="text-gray-600">{job.period}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
