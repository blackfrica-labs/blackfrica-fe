"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sun, Moon, Search, Menu, X } from "lucide-react";
import { useThemeStore } from "@/store/useThemeStore";
import { useAppStore } from "@/store/useAppStore";
import { useIsMounted } from "@/hooks/useIsMounted";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar = () => {
  const pathname = usePathname();
  const { theme, toggleTheme } = useThemeStore();
  const { toggleSearch } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mounted = useIsMounted();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];

  // Normalize current pathname to ensure strict route matching
  const currentPath = pathname
    ? pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname
    : "/";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-bg-primary/80 border-b border-border-primary shadow-md"
          : "bg-transparent border-b border-transparent shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 md:h-16 flex items-center justify-between">
        {/* Brand Logo - Compact responsive sizing */}
        <Link href="/" className="flex items-center group">
          <div className="relative w-28 sm:w-32 md:w-36 h-7 sm:h-8 md:h-9 overflow-hidden">
            {/* Light Mode Logo */}
            <Image
              src="/assets/Blackfrica-logo-light.png"
              alt="BLACKfrica Logo"
              fill
              sizes="150px"
              className="object-contain block dark:hidden group-hover:scale-105 transition-transform duration-300"
              priority
            />
            {/* Dark Mode Logo */}
            <Image
              src="/assets/Blackfrica-logo-dark.png"
              alt="BLACKfrica Logo"
              fill
              sizes="150px"
              className="object-contain hidden dark:block group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links with Active Page Underline & Left-to-Right Hover Animation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? currentPath === "/"
                : currentPath === link.href || currentPath.startsWith(`${link.href}/`);

            return (
              <motion.div
                key={link.name}
                initial="initial"
                whileHover="hover"
                className="relative py-1"
              >
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 block ${
                    isActive
                      ? "text-brand-gold font-semibold"
                      : "text-text-secondary hover:text-brand-gold"
                  }`}
                >
                  {link.name}
                </Link>

                {/* Persistent Underline on Currently Active Page ONLY */}
                {isActive ? (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold rounded-full" />
                ) : (
                  /* Left-to-Right Expanding Hover Underline for Inactive Pages */
                  <motion.span
                    variants={{
                      initial: { scaleX: 0 },
                      hover: { scaleX: 1 },
                    }}
                    style={{ originX: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold rounded-full pointer-events-none"
                  />
                )}
              </motion.div>
            );
          })}
        </nav>

        {/* Right Actions & Utilities (Desktop) */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Search Trigger */}
          <button
            onClick={toggleSearch}
            className="p-2 rounded-full text-text-secondary hover:bg-bg-tertiary transition-colors"
            title="Search"
            aria-label="Search"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-text-secondary hover:bg-bg-tertiary transition-colors relative"
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-brand-gold hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-text-primary hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>
        </div>

        {/* Mobile top bar controls */}
        <div className="flex md:hidden items-center gap-2">

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-text-primary"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Animated with Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-border-primary bg-bg-primary px-5 py-5 space-y-4 shadow-xl"
          >
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: {
                  transition: { staggerChildren: 0.05, delayChildren: 0.05 },
                },
                closed: {
                  transition: { staggerChildren: 0.03, staggerDirection: -1 },
                },
              }}
              className="flex flex-col gap-3"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? currentPath === "/"
                    : currentPath === link.href || currentPath.startsWith(`${link.href}/`);

                return (
                  <motion.div
                    key={link.name}
                    initial="initial"
                    whileHover="hover"
                    variants={{
                      open: { opacity: 1, y: 0 },
                      closed: { opacity: 0, y: -8 },
                    }}
                    transition={{ duration: 0.25 }}
                    className="relative w-fit"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-base font-medium py-1 block ${
                        isActive
                          ? "text-brand-gold font-semibold"
                          : "text-text-primary hover:text-brand-gold"
                      }`}
                    >
                      {link.name}
                    </Link>

                    {/* Active Underline inside mobile drawer */}
                    {isActive ? (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold rounded-full" />
                    ) : (
                      <motion.span
                        variants={{
                          initial: { scaleX: 0 },
                          hover: { scaleX: 1 },
                        }}
                        style={{ originX: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold rounded-full pointer-events-none"
                      />
                    )}
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.15, duration: 0.25 }}
              className="pt-4 border-t border-border-primary flex items-center justify-between gap-3"
            >
              {/* Search Button */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  toggleSearch();
                }}
                className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border border-border-primary text-text-secondary text-xs font-medium"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>

              {/* Theme Toggle Button inside mobile drawer */}
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-border-primary text-text-secondary text-xs font-medium hover:bg-bg-tertiary transition-colors"
                aria-label="Toggle theme"
              >
                {mounted && theme === "dark" ? (
                  <>
                    <Sun className="w-4 h-4 text-brand-gold" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-text-primary" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
