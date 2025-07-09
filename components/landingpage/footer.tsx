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
import { motion } from "framer-motion"
import {
  IconBrandTwitter,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandDiscord,
} from "@tabler/icons-react"
const footerLinks = {
  socials: [
    { name: "Twitter", href: "/https://twitter.com/dhruvtripathi77", icon: IconBrandTwitter },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/dhruv-tripathi-9848792aa/", icon: IconBrandLinkedin },
    { name: "GitHub", href: "/https://github.com/dhruv7tripathi", icon: IconBrandGithub },
    { name: "Discord", href: "#", icon: IconBrandDiscord },
  ],
}

export const Footer = () => {
  return (
    <footer className="relative bg-background border-b text-white overflow-hidden">
      <div className="flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[8rem] sm:text-[16rem] md:text-[20rem] lg:text-[19rem]  font-bold  text-gray-600/10 select-none "
        // style={{ fontFamily: "sans-serif" }}
        >
          LayrdUI
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 lg:py-20">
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
