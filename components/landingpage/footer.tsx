// "use client"

// import Link from "next/link"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import {
//   IconBrandTwitter,
//   IconBrandGithub,
//   IconBrandLinkedin,
//   IconBrandDiscord,
//   IconMail,
//   IconMapPin,
//   IconPhone,
// } from "@tabler/icons-react"

// export const Footer = () => {
//   return (
//     <footer className="bg-background border-t">
//       <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
//           <div className="lg:col-span-1">
//             <Link href="/" className="text-4xl font-bold mb-4 ">
//               UIBlocks
//             </Link>
//             <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
//               Beautiful, responsive UI components and templates built with React, TypeScript, and Tailwind CSS. Ship
//               faster with our production-ready blocks.
//             </p>
//             <div className="flex space-x-4">
//               <Link
//                 href="#"
//                 className="text-muted-foreground hover:text-foreground transition-colors"
//                 aria-label="Twitter"
//               >
//                 <IconBrandTwitter size={20} />
//               </Link>
//               <Link
//                 href="#"
//                 className="text-muted-foreground hover:text-foreground transition-colors"
//                 aria-label="GitHub"
//               >
//                 <IconBrandGithub size={20} />
//               </Link>
//               <Link
//                 href="#"
//                 className="text-muted-foreground hover:text-foreground transition-colors"
//                 aria-label="LinkedIn"
//               >
//                 <IconBrandLinkedin size={20} />
//               </Link>
//               <Link
//                 href="#"
//                 className="text-muted-foreground hover:text-foreground transition-colors"
//                 aria-label="Discord"
//               >
//                 <IconBrandDiscord size={20} />
//               </Link>
//             </div>
//           </div>

//           {/* Product Links */}
//           <div>
//             <h4 className="font-semibold mb-4">Product</h4>
//             <ul className="space-y-3 text-sm">
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Components
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Templates
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Blocks
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Icons
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Figma Kit
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="font-semibold mb-4">Resources</h4>
//             <ul className="space-y-3 text-sm">
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Documentation
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Getting Started
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Changelog
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Blog
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                   Community
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="font-semibold mb-4">Contact</h4>
//             <ul className="space-y-3 text-sm">
//               <li className="flex items-center gap-2 text-muted-foreground">
//                 <IconMail size={16} />
//                 <span>hello@uiblocks.com</span>
//               </li>
//               <li className="flex items-center gap-2 text-muted-foreground">
//                 <IconPhone size={16} />
//                 <span>+1 (555) 123-4567</span>
//               </li>
//               <li className="flex items-start gap-2 text-muted-foreground">
//                 <IconMapPin size={16} className="mt-0.5 flex-shrink-0" />
//                 <span>
//                   123 Design Street
//                   <br />
//                   San Francisco, CA 94102
//                 </span>
//               </li>
//             </ul>
//             <div className="mt-6">
//               <h5 className="font-medium mb-2 text-sm">Support</h5>
//               <ul className="space-y-2 text-sm">
//                 <li>
//                   <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                     Help Center
//                   </Link>
//                 </li>
//                 <li>
//                   <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
//                     Contact Support
//                   </Link>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="border-t">
//         <div className="mx-auto max-w-6xl px-6 py-6 flex justify-center items-center">
//           <h1 className="flex items-center gap-2 text-center">
//             Made with
//             <span className="animate-pulse">❤️</span>
//             heart by Dhruv Tripathi
//           </h1>
//         </div>
//       </div>
//     </footer>
//   )
// }
"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  IconBrandTwitter,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandDiscord,
  IconBrandFacebook,
  IconBrandInstagram,
} from "@tabler/icons-react"
import Image from "next/image"
const footerLinks = {
  pages: [
    { name: "All Components", href: "#" },
    { name: "Templates", href: "#" },
    { name: "Blocks", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Blog", href: "#" },
  ],
  socials: [
    { name: "Facebook", href: "#", icon: IconBrandFacebook },
    { name: "Instagram", href: "#", icon: IconBrandInstagram },
    { name: "Twitter", href: "#", icon: IconBrandTwitter },
    { name: "LinkedIn", href: "#", icon: IconBrandLinkedin },
    { name: "GitHub", href: "#", icon: IconBrandGithub },
    { name: "Discord", href: "#", icon: IconBrandDiscord },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export const Footer = () => {
  return (
    <footer className="relative bg-background border-b text-white overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[8rem] sm:text-[16rem] md:text-[20rem] lg:text-[18rem]  font-bold  text-gray-600/10 select-none "
        // style={{ fontFamily: "sans-serif" }}
        >
          UIBlocks
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12"
        >
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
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
            <p className="text-gray-400 text-sm leading-relaxed"> Beautiful, responsive UI components and templates built with React, TypeScript, and Tailwind CSS. Ship
              faster with our production-ready blocks.</p>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white">Pages</h3>
            <ul className="space-y-4">
              {footerLinks.pages.map((link, index) => (
                <motion.li key={link.name} variants={itemVariants} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white">Socials</h3>
            <ul className="space-y-4">
              {footerLinks.socials.map((social, index) => (
                <motion.li
                  key={social.name}
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={social.href}
                    className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-200 text-sm group"
                  >
                    <social.icon size={16} className="group-hover:scale-110 transition-transform duration-200" />
                    {social.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white">Legal</h3>
            <ul className="space-y-4">
              {footerLinks.legal.map((link, index) => (
                <motion.li key={link.name} variants={itemVariants} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          {/* <motion.div variants={itemVariants} className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-white">Register</h3>
            <ul className="space-y-4">
              {footerLinks.register.map((link, index) => (
                <motion.li key={link.name} variants={itemVariants} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div> */}
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-gray-800 origin-left"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-gray-400 text-sm"
            >
              Built with ❤️ for developers worldwide
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center gap-4"
            >
              {footerLinks.socials.slice(0, 4).map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
