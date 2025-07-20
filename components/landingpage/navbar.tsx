"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { IconMenu2, IconX } from "@tabler/icons-react"
import { motion, useScroll, AnimatePresence } from "framer-motion"
import { Themetoggle } from '../ui/themetoggle';
import { SiX, SiGithub } from "react-icons/si";
import { navItems } from "@/contants"
import { cn } from "@/lib/utils"
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)


  function handleScroll() {
    if (window.scrollY > 0) {
      return setIsScrolled(true);
    }

    return setIsScrolled(false);
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [])

  return (
    <nav
      className={cn(
        "w-full transition-all border-t sticky top-0 z-50 duration-300",
        isScrolled
          ? "border-b border-neutral-800/50 bg-neutral-900/40 shadow-lg backdrop-blur-md"
          : "border-transparent bg-transparent shadow-none backdrop-blur-none",
      )}
    >
      <div className="mx-auto max-w-8xl mr-12 ml-12">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link
              href="/"
              aria-label="home"
              className=" flex items-center p-2 m-2 mr-4 space-x-2">
              {/* <Image
                src="/layrd.png"
                alt="Bloggify Logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover lg:h-10 lg:w-10 md:h-10 md:w-10 sm:h-8 sm:w-8"
                priority
              /> */}
              <div className="flex items-center justify-center bg-white dark:bg-[#0e0e0e] h-10 w-10 rounded-lg shadow-lg shadow-black/40">
                <svg
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-9 h-9 text-black dark:text-gray-200"
                >
                  {/* Layer 1 */}
                  <path
                    d="M20 35 L50 20 L80 35 L50 50 Z"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinejoin="round"
                    fill="url(#layerGradient)"
                  />
                  {/* Layer 2 */}
                  <path
                    d="M20 50 L50 35 L80 50 L50 65 Z"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinejoin="round"
                    fill="url(#layerGradient)"
                  />
                  {/* Layer 3 */}
                  <path
                    d="M20 65 L50 50 L80 65 L50 80 Z"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinejoin="round"
                    fill="url(#layerGradient)"
                  />

                  {/* Gradient Definition */}
                  <defs>
                    <linearGradient id="layerGradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                      <stop stopColor="currentColor" stopOpacity="0.8" />
                      <stop stopColor="currentColor" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <span className='text-2xl  space-x-2.5 font-bold'>LayrdUI</span>
            </Link>

            <div

              className="hidden md:flex space-x-6"
            >
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-700 dark:text-gray-300 font-medium hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div

            className="hidden md:flex items-center space-x-4"
          >
            {/* <div >
              <Button variant="ghost" size="sm" asChild>
                <Link href="#">Sign In</Link>
              </Button>
            </div>
            <div>
              <Button size="sm" asChild>
                <Link href="#">Get Started</Link>
              </Button>
            </div> */}
            <div className="flex items-center ml-24 gap-4 ">
              {/* <Link href="https://github.com/dhruv7tripathi" >
                <SiGithub size={20} />
              </Link> */}
              <Themetoggle />
              <Link href="https://twitter.com/dhruvtripathi77">
                <SiX size={18} />
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div >
              {isMenuOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
            </div>
          </button>
        </div>
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden border-t bg-background/95 backdrop-blur-sm overflow-hidden"
            >
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                exit={{ y: -20 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="px-2 py-4 space-y-2"
              >
                {navItems.map((item) => (
                  <div key={item.href}>
                    <Link
                      href={item.href}
                      className="text-primary dark:text-primary font-medium hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </div>
                ))}
                <div
                  className="pt-4 border-t space-y-2"
                >
                  {/* <div >
                    <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
                      <Link href="#" onClick={() => setIsMenuOpen(false)}>
                        Sign In
                      </Link>
                    </Button>
                  </div>
                  <div >
                    <Button size="sm" className="w-full" asChild>
                      <Link href="#" onClick={() => setIsMenuOpen(false)}>
                        Get Started
                      </Link>
                    </Button>
                  </div> */}
                  <div>
                    <Themetoggle />
                    <SiX size={18} />
                    <SiGithub size={24} />

                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
