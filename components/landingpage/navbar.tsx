"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { IconMenu2, IconX } from "@tabler/icons-react"
import { motion, AnimatePresence } from "framer-motion"
import { Themetoggle } from '../ui/themetoggle';
import { SiX, SiGithub } from "react-icons/si";
import Image from "next/image"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-20  bg-background/80 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* <div className="bg-black dark:bg-white w-10 h-10 backdrop-blur-md rounded-full flex items-center justify-center">
              <span className="font-bold text-white dark:text-black text-xl">U</span>
            </div> */}
            <Link
              href="/"
              aria-label="home"
              className=" flex items-center space-x-2">
              <Image
                src="/layrd.png"
                alt="Bloggify Logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover lg:h-10 lg:w-10 md:h-10 md:w-10 sm:h-8 sm:w-8"
                priority
              />
              <span className='text-2xl font-bold'>LayrdUI</span>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden md:flex items-center space-x-8"
          >
            {["Components", "Templates", "Docs", "Pricing"].map((item, index) => (
              <div
                key={item}

              >
                <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
                  {item}
                </Link>
              </div>
            ))}
          </motion.div>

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
            <div className="flex items-center gap-2 space-x-2">
              <Themetoggle />
              <SiX size={18} />
              <SiGithub size={20} />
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
                {["Components", "Templates", "Docs", "Pricing"].map((item, index) => (
                  <div
                    key={item}
                  >
                    <Link
                      href="#"
                      className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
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
    </motion.nav>
  )
}
