"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Navbar from "./navbar"
import { Cover } from "../ui/cover"
import {
    IconBrandNextjs,
    IconBrandReact,
    IconBrandFramerMotion,
    IconBrandTailwind,
} from "@tabler/icons-react"
import { motion } from "framer-motion"
import { Spotlight } from "../ui/spotlight-new"
import { FeaturesSectionWithHoverEffects } from "./feature-section"
import { Footer } from "./footer"
import { FAQSection } from "./faq"
import Nextjs from "../icons/Nextjs"
import ReactIcon from "../icons/React"
import Motion from "../icons/Motion"
import TailwindIcon from "../icons/tailwind"
import ShadcnIcon from "../icons/Shadcn"
export const HeroSection = () => {
    return (
        <div className="bg-white/[0.96] dark:bg-black/[0.96] ">
            <Navbar />
            <Spotlight />

            <div className="relative z-0 overflow-hidden pointer-events-none">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-radial from-gray-200/20 via-gray-100/10 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                    className="absolute top-20 -right-40 w-96 h-96 bg-gradient-radial from-blue-200/15 via-blue-100/5 to-transparent rounded-full blur-3xl"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                    className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-radial from-purple-200/10 via-purple-100/5 to-transparent rounded-full blur-3xl"
                />
            </div>

            <main className="relative z-10">
                {/* Hero Section */}
                <section className="px-4 sm:px-6 py-16 sm:py-20 lg:py-32">
                    <div className="mx-auto max-w-6xl text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight"
                        >
                            Ship <Cover className="font-serif">Faster</Cover>
                            <br />
                            with Stunning UI Blocks
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                            className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground lg:mt-8 px-4"
                        >
                            Many Components and Templates in TypeScript, TailwindCSS and Framer Motion which helps to reduce many
                            hours of development time.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
                            className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-center lg:mt-12 px-4"
                        >
                            <motion.div
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <Button asChild size="lg" className="text-base w-full sm:w-auto">
                                    <Link href="/products">Start Building</Link>
                                </Button>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <Button asChild variant="outline" size="lg" className="text-base bg-transparent w-full sm:w-auto">
                                    <Link href="#">Browse Docs</Link>
                                </Button>
                            </motion.div>
                        </motion.div>

                        {/* Tech Stack Icons */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
                            className="mt-12 sm:mt-16 lg:mt-20"
                        >
                            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 opacity-60">
                                <Nextjs fontSize={30} />
                                <ReactIcon fontSize={30} />
                                <Motion fontSize={30} />
                                <TailwindIcon />
                                <ShadcnIcon fontSize={30} />
                                {/* {[
                                    {
                                        icon: IconBrandNextjs,
                                        name: "Next.js",
                                        className: "dark:bg-black bg-white text-black dark:text-white",
                                    },
                                    {
                                        icon: IconBrandReact,
                                        name: "React",
                                        className: "dark:bg-black bg-white text-blue-400",
                                    },
                                    {
                                        icon: IconBrandFramerMotion,
                                        name: "Motion",
                                        className: "dark:bg-black bg-white text-black dark:text-white",
                                    },
                                    {
                                        icon: IconBrandTailwind,
                                        name: "Tailwind",
                                        className: "dark:bg-black bg-white text-blue-500",
                                    },
                                ].map((tech, index) => (
                                    <motion.div
                                        key={tech.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                                        whileHover={{
                                            scale: 1.1,
                                            y: -5,
                                            transition: { type: "spring", stiffness: 400, damping: 10 },
                                        }}
                                        className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 cursor-pointer"
                                    >
                                        <tech.icon size={30} className={tech.className} />
                                        <span className="text-xs sm:text-sm font-medium">{tech.name}</span>
                                    </motion.div>
                                ))} */}
                            </div>
                        </motion.div>
                    </div>
                </section>

                <FeaturesSectionWithHoverEffects />
                <FAQSection />
                <Footer />
            </main>
        </div>
    )
}
