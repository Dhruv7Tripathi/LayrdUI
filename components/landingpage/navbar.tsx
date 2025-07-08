// 'use client'
// import React from 'react';
// import Link from 'next/link';
// import { useSession } from 'next-auth/react';
// import UserAccountNav from '../(auth)/userAccountNav';
// import SignInButton from '../(auth)/SignInButton';
// import { Menu, X } from 'lucide-react';
// import { Button } from '../ui/button';
// import { cn } from '@/lib/utils';
// import Image from 'next/image';
// import { Themetoggle } from '../ui/themetoggle';

// // const menuItems = [
// //   { name: 'Home', href: '/' },
// //   { name: 'Templates', href: '/Templates' },
// //   { name: 'Pricing', href: '/pricing' },
// // ]

// const Navbar = () => {
//   const { data: session } = useSession();
//   const [menuState, setMenuState] = React.useState(false)
//   const [isScrolled,] = React.useState(false)
//   return (
//     <header>
//       <nav
//         data-state={menuState && 'active'}
//         className="z-20 w-full px-2 group">
//         <div className={cn('mx-auto mt-2 max-w-6xl px-6 transition-all duration-300 lg:px-4')}>
//           <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
//             <div className="flex w-full  lg:w-auto">
//               <Link
//                 href="/"
//                 aria-label="home"
//                 className=" flex items-center space-x-2">
//                 <Image
//                   src="/layrd.png"
//                   alt="Bloggify Logo"
//                   width={40}
//                   height={40}
//                   className="h-10 w-10 rounded-full object-cover lg:h-10 lg:w-10 md:h-10 md:w-10 sm:h-8 sm:w-8"
//                   priority
//                 />
//                 <span className='text-2xl font-bold'>Layrd</span>
//               </Link>

//               <button
//                 onClick={() => setMenuState(!menuState)}
//                 aria-label={menuState == true ? 'Close Menu' : 'Open Menu'}
//                 className="relative z-20 -m-2.5 px-24 ml-24  block cursor-pointer p-2.5 lg:hidden">
//                 <Menu className="in-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto  size-6 duration-200" />
//                 <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
//               </button>
//             </div>

//             {/* <div className="absolute inset-0 m-auto hidden size-fit lg:block">
//               <ul className="flex gap-8 text-sm">
//                 {menuItems.map((item, index) => (
//                   <li key={index}>
//                     <Link
//                       href={item.href}
//                       className="text-black text-xl dark:text-white hover:text-accent-foreground duration-150">
//                       <span>{item.name}</span>
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             </div> */}

//             <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
//               {/* <div className="lg:hidden">
//                 <ul className="space-y-6 text-base">
//                   {menuItems.map((item, index) => (
//                     <li key={index}>
//                       <Link
//                         href={item.href}
//                         className="text-white hover:text-accent-foreground block duration-150">
//                         <span>{item.name}</span>
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div> */}
//               <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
//                 <Themetoggle />
//                 {/* <Button
//                   asChild
//                   variant="outline"
//                   size="sm"
//                   className={cn(isScrolled && 'lg:hidden')}>

//                   {session?.user ? (
//                     <UserAccountNav user={session.user} />
//                   ) : (
//                     <SignInButton text={"Sign In"} />
//                   )}

//                 </Button> */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </header>
//   )
// }
// export default Navbar
"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { IconMenu2, IconX } from "@tabler/icons-react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-20  bg-background/80 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link href="/" className="text-xl font-bold">
              UIBlocks
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hidden md:flex items-center space-x-8"
          >
            {["Components", "Templates", "Docs", "Pricing"].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
                  {item}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Desktop CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="hidden md:flex items-center space-x-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="sm" asChild>
                <Link href="#">Sign In</Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="sm" asChild>
                <Link href="#">Get Started</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
          >
            <motion.div animate={{ rotate: isMenuOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
              {isMenuOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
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
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <Link
                      href="#"
                      className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className="pt-4 border-t space-y-2"
                >
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
                      <Link href="#" onClick={() => setIsMenuOpen(false)}>
                        Sign In
                      </Link>
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button size="sm" className="w-full" asChild>
                      <Link href="#" onClick={() => setIsMenuOpen(false)}>
                        Get Started
                      </Link>
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
