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
