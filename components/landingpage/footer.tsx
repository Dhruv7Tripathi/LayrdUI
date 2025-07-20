"use client"

import Link from "next/link"
import {
  IconBrandTwitter,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandDiscord,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react"
import { motion } from "framer-motion"
export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-black">
      {/* <div className="flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[8rem] sm:text-[16rem]  md:text-[20rem] lg:text-[19rem]  font-bold  text-gray-700/10 select-none "
          style={{ fontFamily: "sans-serif" }}
        >
          LayrdUI
        </motion.div>
      </div> */}
      <div className="border-t ">
        <div className="mx-auto max-w-8xl ml-12 border-t px-4 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16">
            <div className="lg:col-span-1">
              <Link
                href="/"
                aria-label="home"
                className=" flex items-center space-x-4">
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
                <span className='text-2xl font-bold'>LayrdUI</span>
              </Link>
              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                Beautiful, responsive UI components and templates built with React, TypeScript, and Tailwind CSS. Ship
                faster with our production-ready blocks.
              </p>
              <div className="flex space-x-4">
                <Link
                  href="https://twitter.com/dhruvtripathi77"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Twitter"
                >
                  <IconBrandTwitter size={20} />
                </Link>
                <Link
                  href="/https:github.com/dhruv7tripathi"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="GitHub"
                >
                  <IconBrandGithub size={20} />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/dhruv-tripathi-9848792aa/"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <IconBrandLinkedin size={20} />
                </Link>
              </div>
            </div>

            <div className=" mx-auto mr-12 ">
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Components
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Templates
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Blocks
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Icons
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mx-auto ">
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Getting Started
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                    Community
                  </Link>
                </li>
              </ul>
            </div>
            {/* </div> */}

          </div>
        </div>
      </div>
      <div className="border-t-border-gray-200">
        <div className="mx-auto max-w-6xl px-6 py-6 flex justify-center items-center">
          <h1 className="flex items-center gap-2 text-center">
            Made with
            <span className="animate-pulse">❤️</span>
            heart by this guy
          </h1>
        </div>
      </div>
    </footer>
  )
}
// "use client"
// import { motion } from "framer-motion"
// import {
//   IconBrandTwitter,
//   IconBrandGithub,
//   IconBrandLinkedin,
//   IconBrandDiscord,
// } from "@tabler/icons-react"
// const footerLinks = {
//   socials: [
//     { name: "Twitter", href: "/https://twitter.com/dhruvtripathi77", icon: IconBrandTwitter },
//     { name: "LinkedIn", href: "https://www.linkedin.com/in/dhruv-tripathi-9848792aa/", icon: IconBrandLinkedin },
//     { name: "GitHub", href: "/https://github.com/dhruv7tripathi", icon: IconBrandGithub },
//     { name: "Discord", href: "#", icon: IconBrandDiscord },
//   ],
// }

// export const Footer = () => {
//   return (
//     <footer className="relative bg-background border-b text-white overflow-hidden">
// <div className="flex items-center justify-center pointer-events-none">
//   <motion.div
//     initial={{ opacity: 0, scale: 0.8 }}
//     whileInView={{ opacity: 1, scale: 1 }}
//     viewport={{ once: true }}
//     transition={{ duration: 1.5, ease: "easeOut" }}
//     className="text-[8rem] sm:text-[16rem] md:text-[20rem] lg:text-[19rem]  font-bold  text-gray-600/10 select-none "
//   // style={{ fontFamily: "sans-serif" }}
//   >
//     LayrdUI
//   </motion.div>
// </div>

//       <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 lg:py-20">
//         <motion.div
//           initial={{ scaleX: 0 }}
//           whileInView={{ scaleX: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 1, delay: 0.5 }}
//           className="mt-16 pt-8 border-t border-gray-800 origin-left"
//         >
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
//             <motion.p
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: 0.7 }}
//               className="text-gray-400 text-sm"
//             >
//               Built with ❤️ for developers worldwide
//             </motion.p>
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: 0.8 }}
//               className="flex items-center gap-4"
//             >
//               {footerLinks.socials.slice(0, 4).map((social, index) => (
//                 <motion.a
//                   key={social.name}
//                   href={social.href}
//                   whileHover={{ scale: 1.2, y: -2 }}
//                   whileTap={{ scale: 0.9 }}
//                   className="text-gray-400 hover:text-white transition-colors duration-200"
//                   aria-label={social.name}
//                 >
//                   <social.icon size={20} />
//                 </motion.a>
//               ))}
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </footer>
//   )
// }
