"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ShoppingCart, ArrowRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/app/utils/utils";
import Link from "next/link";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About me", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blogs" },
];

const pagesDropdownItems = [
  {
    name: "Blog Single",
    href: "/blogs/how-to-align-your-brand-story-with-visual-design",
  },
  { name: "Style guide", href: "/template-info/style-guide" },
  { name: "License", href: "/template-info/license" },
  { name: "Changelog", href: "#" },
  { name: "404 Page", href: "/404" },
  { name: "Password Protected", href: "#" },
];

const dropdownVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, y: 10, scale: 0.95, transition: { duration: 0.2 } },
};

const Header = () => {
  const pathname = usePathname();
  const [isPagesOpen, setIsPagesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-9">
        <div className="flex items-center justify-between h-16 py-10">
          <Link href="/" className="text-3xl font-bold text-gray-900">
            Mark.R
          </Link>

          {/* Menú Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-gray-700 hover:underline hover:decoration-2 hover:decoration-black hover:underline-offset-2 font-bold transition-colors duration-200",
                  pathname === item.href
                    ? "underline decoration-2 decoration-black underline-offset-2"
                    : ""
                )}
              >
                {item.name}
              </Link>
            ))}

            {/* Dropdown Pages */}
            <div
              className="relative"
              onMouseEnter={() => setIsPagesOpen(true)}
              onMouseLeave={() => setIsPagesOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-bold transition-colors">
                <span>Pages</span>
                <motion.div
                  animate={{ rotate: isPagesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isPagesOpen && (
                  <motion.div
                    className="absolute top-full left-0 w-48 bg-white rounded-2xl shadow-lg border border-gray-100 py-2 px-2 z-50"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {pagesDropdownItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-2 py-2 text-sm text-gray-700 font-semibold rounded-lg hover:bg-stone-100 hover:text-gray-900"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Botones / Iconos */}
          <div className="flex items-center space-x-4">
            {/* Carrito */}
            <div className="relative hidden md:block">
              <button className="p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200">
                <ShoppingCart className="w-5 h-5" />
              </button>
              <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                2
              </span>
            </div>

            {/* Signup */}
            <Link
              href="/signup"
              className="hidden md:flex bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 items-center space-x-2"
            >
              <span>SignUp</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Botón menú móvil */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Drawer lateral */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 w-64 h-full bg-white shadow-lg z-50 p-6 flex flex-col space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold">Menú</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Links */}
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "text-gray-700 font-semibold hover:underline hover:decoration-2 hover:decoration-black hover:underline-offset-2",
                      pathname === item.href ? "underline decoration-2 decoration-black underline-offset-2" : ""
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Dropdown Pages en mobile */}
                <details className="group">
                  <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-700">
                    Pages
                    <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="ml-4 mt-2 space-y-2">
                    {pagesDropdownItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block text-sm text-gray-600 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </details>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
