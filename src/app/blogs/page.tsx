"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { blogPosts } from "@/data/blog";
import { Calendar, Clock } from "lucide-react";
import PageContainer from "@/components/containers/page-container";
import SectionContainer from "@/components/containers/section-container";
import Image from "next/image";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All blogs");

  const categories = [
    "All blogs",
    "Business",
    "Insights",
    "Design",
    "Creativity",
    "Freelancing",
  ];

  const filteredPosts =
    activeCategory === "All blogs"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <PageContainer>
      <SectionContainer>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-7xl md:text-8xl lg:text-[270px] font-bold text-black leading-none">
            Blogs
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium cursor-pointer ${
                activeCategory === category
                  ? "bg-black text-white"
                  : "bg-white text-gray-700 hover:bg-black hover:text-white border border-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-12">
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <Link href={`/blogs/${post.slug}`}>
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                  height={300}
                  width={400}
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-black leading-tight hover:text-gray-700 transition-colors duration-200">
                    {post.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </SectionContainer>
    </PageContainer>
  );
}
