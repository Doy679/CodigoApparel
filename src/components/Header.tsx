"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useCartCount } from "@/store/useCartStore";
import { getHeaderMode } from "@/lib/headerMode";
import SearchOverlay from "./SearchOverlay";
import { motion, AnimatePresence } from "framer-motion";

// Every header control gets a 44x44px tap area. The icon inside keeps its size.
const ICON_BUTTON_BOX =
  "h-11 w-11 items-center justify-center hover:text-neutral-400 transition-colors";
const ICON_BUTTON = `inline-flex ${ICON_BUTTON_BOX}`;

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollFrame = useRef<number | null>(null);
  const scrolledRef = useRef(false);
  const cartCount = useCartCount();
  const visibleCartCount = isMounted ? cartCount : 0;
  const cartLabel = `Cart, ${visibleCartCount} ${visibleCartCount === 1 ? "item" : "items"}`;

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    const updateScrollState = () => {
      scrollFrame.current = null;
      const nextIsScrolled = window.scrollY > 2;
      if (scrolledRef.current !== nextIsScrolled) {
        scrolledRef.current = nextIsScrolled;
        setIsScrolled(nextIsScrolled);
      }
    };
    const handleScroll = () => {
      if (scrollFrame.current === null) {
        scrollFrame.current = window.requestAnimationFrame(updateScrollState);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollFrame.current !== null) {
        window.cancelAnimationFrame(scrollFrame.current);
      }
      clearTimeout(timer);
    };
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = previousOverflow || "";
    }
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: "/store", label: "Store" },
    { href: "/collections", label: "Collections" },
    { href: "/lookbook", label: "Lookbook" },
    { href: "/about", label: "Manifesto" }
  ];

  const headerMode = getHeaderMode({ pathname, isScrolled, isMobileMenuOpen });

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          headerMode === "solid"
            ? "bg-white/90 backdrop-blur-md py-1.5 text-black border-b border-gray-100"
            : "bg-transparent py-2.5 text-white"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                className={`${ICON_BUTTON} lg:hidden -ml-3`}
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <nav className="hidden lg:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.3em]">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="hover:text-neutral-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
              <Link
                href="/"
                className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tighter uppercase italic leading-none"
              >
                Codigo
              </Link>
            </div>

            <div className="flex items-center -mr-3 md:gap-2">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
                className={ICON_BUTTON}
              >
                <Search size={18} />
              </button>

              <Link
                href="/cart"
                aria-label={cartLabel}
                className={`${ICON_BUTTON} relative md:w-auto md:gap-2 md:px-3`}
              >
                <ShoppingBag size={18} />
                {visibleCartCount > 0 && (
                  <span
                    aria-hidden="true"
                    className={`md:hidden absolute top-1 right-0 min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-black leading-[18px] text-center ${
                      headerMode === "solid" ? "bg-black text-white" : "bg-white text-black"
                    }`}
                  >
                    {visibleCartCount}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="hidden md:inline text-[11px] font-black uppercase tracking-widest"
                >
                  ({visibleCartCount})
                </span>
              </Link>

              <Link
                href="/account"
                aria-label="Account"
                className={`hidden sm:inline-flex ${ICON_BUTTON_BOX}`}
              >
                <User size={18} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white pt-24"
          >
            <nav className="flex flex-col items-center gap-8 p-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl font-black uppercase italic tracking-tighter hover:text-neutral-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="flex items-center gap-4 mt-12"
              >
                <Link
                  href="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Account"
                  className={ICON_BUTTON}
                >
                  <User size={24} />
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label={cartLabel}
                  className={ICON_BUTTON}
                >
                  <ShoppingBag size={24} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-auto pt-12 text-center"
              >
                <p className="text-[8px] font-black uppercase tracking-[0.5em] text-neutral-300">
                  Codigo Street & Culture © 2026
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {isSearchOpen && (
        <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      )}
    </>
  );
}
