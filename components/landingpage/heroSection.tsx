"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Navbar from "./landing-navbar"
import { Cover } from "../ui/cover"
import { motion } from "framer-motion"
import { Spotlight } from "../ui/spotlight-new"
import { FeaturesSectionWithHoverEffects } from "./feature-section"
import { Footer } from "./landing-footer"
import { FAQSection } from "./faq"
import Nextjs from "../icons/Nextjs"
import ReactIcon from "../icons/React"
import Motion from "../icons/Motion"
import TailwindIcon from "../icons/tailwind"
import ShadcnIcon from "../icons/Shadcn"
import { ChevronRight } from 'lucide-react';
import {
    IconBrandNextjs,
    IconBrandReact,
    IconBrandTailwind,
    IconBrandTypescript
} from "@tabler/icons-react";
import { Tags, TagItem } from "@/components/ui/tags";

const techs = [
    { name: 'NextJS', logo: <IconBrandNextjs size={28} /> },
    { name: 'React', logo: <IconBrandReact size={28} /> },
    { name: 'Tailwind', logo: <IconBrandTailwind size={28} /> },
    { name: 'Typescript', logo: <IconBrandTypescript size={28} /> }
]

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
                <section className="px-4 sm:px-6 py-16 sm:py-20 lg:py-32">
                    <div className="mx-auto max-w-6xl text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl  font-bold tracking-tight leading-tight"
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
                            <motion.div transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                                <Button
                                    size="lg"
                                    className="text-lg px-8 py-5 w-[18rem] sm:w-auto"
                                >
                                    <Link href="/products">Start Building</Link>
                                </Button>
                            </motion.div>

                            <motion.div
                                // whileHover={{ scale: 1.03 }}
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <Button
                                    size="lg"
                                    className="text-lg w-full sm:w-auto bg-white dark:bg-black text-neutral-900 dark:text-neutral-100 group"
                                >
                                    <Link href="/docs/intro" className="flex items-center">
                                        Browse Docs
                                        <motion.span
                                            whileHover={{ x: 4 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        >
                                            <ChevronRight className="ml-2 size-5 transition-transform group-hover:translate-x-3" />
                                        </motion.span>
                                    </Link>
                                </Button>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
                            className="mt-12 sm:mt-16 lg:mt-16"
                        >
                            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-6 opacity-60">
                                <Nextjs fontSize={30} />
                                <ReactIcon fontSize={30} />
                                <Motion fontSize={30} />
                                <TailwindIcon />
                                <ShadcnIcon fontSize={30} />
                            </div>
                        </motion.div>
                    </div>
                </section>
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className=" bg-gradient-radial from-gray-200/20  via-gray-100/10 to-transparent"
                >
                    <div className="max-w-7xl py-16 mx-auto px-6 ">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                            <div className="flex-1 lg:w-1/2 space-y-6">
                                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Saas Template</h1>
                                <p className="text-muted-foreground">
                                    A modern software as a service template built with Next.js, TypeScript, and Tailwind CSS. Ideal for launching your SaaS product quickly and efficiently.
                                </p>
                                <div>
                                    <Button asChild variant="outline" className="mt-4">
                                        <Link href="https://layrd-ui-syntax.vercel.app//">Live Preview</Link>
                                    </Button>
                                    <Button asChild variant="default" className="mt-4 ml-2">
                                        <Link href={"/Syntax.zip"}>
                                            Download</Link>
                                    </Button>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
                                    <Tags overlap={true}>
                                        {techs.map((tech, index) => (
                                            <TagItem
                                                key={index}
                                                item={tech}
                                            />
                                        ))}
                                    </Tags>
                                </div>
                            </div>
                            <div className="flex-1 lg:w-1/2">
                                <video
                                    src="/videos/Syntax.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full rounded-xl shadow-lg"
                                    poster="/temp1.jpg"
                                />
                            </div>
                        </div>
                    </div>
                </motion.section>
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className=" bg-gradient-radial from-gray-200/20 via-gray-100/10 to-transparent"
                >
                    <div className="max-w-7xl py-16 mx-auto px-6 ">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                            <div className="flex-1 lg:w-1/2 space-y-6">
                                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Minimal Portfolio</h1>
                                <p className="text-muted-foreground">
                                    A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
                                    work.
                                </p>
                                <div>
                                    <Button asChild variant="outline" className="mt-4">
                                        <Link href="https://portfolio-temp-seven-alpha.vercel.app/">Live Preview</Link>
                                    </Button>
                                    <Button asChild variant="default" className="mt-4 ml-2">
                                        <Link href={"/temp1.zip"}>
                                            Download</Link>
                                    </Button>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
                                    <Tags overlap={true}>
                                        {techs.map((tech, index) => (
                                            <TagItem
                                                key={index}
                                                item={tech}
                                            />
                                        ))}
                                    </Tags>
                                </div>
                            </div>
                            <div className="flex-1 lg:w-1/2">
                                <video
                                    src="/videos/temp1.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full rounded-xl shadow-lg"
                                    poster="/temp1.jpg"
                                />
                            </div>
                        </div>
                    </div>
                </motion.section>
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className=" bg-gradient-radial  from-gray-200/20 via-gray-100/10 to-transparent"
                >
                    <div className="max-w-7xl mx-auto px-6 py-24">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                            <div className="flex-1 lg:w-1/2 space-y-6">
                                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Sidefolio</h1>
                                <p className="text-muted-foreground">
                                    A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
                                    work.
                                </p>
                                <div>
                                    <Button asChild variant="outline" className="mt-4">
                                        <Link href="https://sidefolio-temp.vercel.app/">Live Preview</Link>
                                    </Button>
                                    <Button asChild variant="default" className="mt-4 ml-2">
                                        <Link href={"/sidefolio-temp.zip"}>
                                            Download</Link>
                                    </Button>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
                                    <Tags overlap={true}>
                                        {techs.map((tech, index) => (
                                            <TagItem
                                                key={index}
                                                item={tech}
                                            />
                                        ))}
                                    </Tags>
                                </div>
                            </div>

                            {/* Image */}
                            <div className="flex-1 lg:w-1/2">
                                <video
                                    src="/videos/temp2.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full rounded-xl shadow-lg"
                                    poster="/temp1.jpg"
                                />
                            </div>
                        </div>
                    </div>
                </motion.section>
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className=" bg-gradient-radial from-gray-200/20 via-gray-100/10 to-transparent"
                >
                    <div className="max-w-7xl mx-auto px-6 py-24">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                            <div className="flex-1 lg:w-1/2 space-y-6">
                                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Simple Portfolio</h1>
                                <p className="text-muted-foreground">
                                    A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
                                    work.
                                </p>
                                <div>
                                    <Button asChild variant="outline" className="mt-4">
                                        <Link href="https://animatedportfolio-nu.vercel.app/">Live Preview</Link>
                                    </Button>
                                    <Button asChild variant="default" className="mt-4 ml-2">
                                        <Link href={"/Animated-portfolio.zip"}>
                                            Download</Link>
                                    </Button>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
                                    <Tags overlap={true}>
                                        {techs.map((tech, index) => (
                                            <TagItem
                                                key={index}
                                                item={tech}
                                            />
                                        ))}
                                    </Tags>
                                </div>
                            </div>

                            {/* Image */}
                            <div className="flex-1 lg:w-1/2">
                                <video
                                    src="/videos/temp3.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full rounded-xl shadow-lg"
                                    poster="/temp1.jpg"
                                />
                            </div>
                        </div>
                    </div>
                </motion.section>

                <FeaturesSectionWithHoverEffects />
                <FAQSection />
                <Footer />
            </main>
        </div>
    )
}
