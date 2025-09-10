"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Navbar from "./landing-navbar"
import { motion } from "framer-motion"
import TextShimmer from "@/components/code/textshimmer";
import { Footer } from "./landing-footer"
// import { FAQSection } from "./faq"
import Nextjs from "../icons/Nextjs"
import ReactIcon from "../icons/React"
import Motion from "../icons/Motion"
import TailwindIcon from "../icons/tailwind"
import ShadcnIcon from "../icons/Shadcn"
import { ChevronRight, ChevronRightIcon } from 'lucide-react';
import { ComponentPackCard } from "@/components/landingpage/componentsCards";
import Image from "next/image"
import Cta from "./cta"
export const HeroSection = () => {
    return (
        <div className="bg-white/[0.96] dark:bg-neutral-900/[1.96] ">
            <Navbar />
            {/* <Spotlight /> */}
            <div
                aria-hidden
                className="z-[2] absolute inset-0 pointer-events-none isolate opacity-40 contain-strict hidden lg:block"
            >
                <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(220,70%,85%,.12)_0,hsla(220,50%,55%,.04)_50%,hsla(220,30%,45%,0)_80%)]" />
                <div className="h-[80rem] absolute right-0 top-0 w-56 rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(280,70%,85%,.08)_0,hsla(280,50%,45%,.03)_80%,transparent_100%)] translate-x-1/2 -translate-y-1/2" />
                <div className="h-[80rem] -translate-y-[350px] absolute left-0 top-0 w-56 -rotate-45 bg-[radial-gradient(50%_50%_at_50%_50%,hsla(200,70%,85%,.06)_0,hsla(200,50%,45%,.02)_80%,transparent_100%)]" />
            </div>

            <main className="relative z-10">

                <section className="px-4 sm:px-6 min-h-screen py-16 sm:py-20 lg:py-32">
                    <div className="mx-auto  mt-14 text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="bg-gradient-stop mx-auto max-w-6xl text-balance bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900/30 dark:from-neutral-100 dark:via-neutral-100 via-50% dark:to-neutral-100/30 bg-clip-text py-2 text-5xl font-medium leading-[1.1] tracking-tighter text-transparent md:text-6xl lg:text-7xl"
                        >
                            {/* Ship <Cover className="font-serif">Faster</Cover>
                            <br />
                            with Stunning UI Blocks */}
                            Create Interfaces That Stand Out
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                            className="mx-auto mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-muted-foreground lg:mt-8 px-4"
                        >
                            Focus on your ideas, not boilerplate code. LayrdUI provides elegant, customizable blocks to bring your projects to life quickly.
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
                                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            >
                                <Button
                                    size="lg"
                                    className="text-lg w-full sm:w-auto bg-background hover:bg-background dark:bg-background text-neutral-900 dark:text-neutral-100 group"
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
                <section className=" ml-8 mr-8">
                    <div className="flex flex-col items-center justify-center gap-4 text-center">
                        {/* <span className="text-sm font-semibold text-neutral-500">Build</span> */}
                        <TextShimmer
                            className="cursor-default  text-sm"
                            repeatDelay={0.5}
                            delay={1.5}
                        >
                            Build
                        </TextShimmer>

                        <h1 className="text-5xl font-semibold p-2 text-balance bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900/30 dark:from-neutral-100 dark:via-neutral-100 dark:to-neutral-100/30 bg-clip-text text-transparent">
                            Let&apos;s build something amazing
                        </h1>

                        <p className="text-base text-neutral-400 max-w-xl">
                            LayrdUI templates built with Next.js, TypeScript, and Tailwind CSS. Together, we can create something truly special.
                        </p>
                    </div>

                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative border-b border-neutral-800 text-neutral-900 dark:text-neutral-50 py-20"
                    >
                        <div className="mx-auto  max-w-8xl px-6">
                            <div className=" grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">

                                <div className="max-w-3xl space-y-4">
                                    <h1 className="text-xl font-semibold sm:text-4xl">Bloggify</h1>
                                    <p className="text-zinc-400 max-w-[80%] text-[15px]">
                                        A simple, clean, modern and minimalistic blog template for startups.
                                        Filled with microinteractions to keep your users engaged.
                                    </p>
                                    <Button
                                        asChild
                                        className="pointer-events-auto mt-2 hover:bg-background border-1 border-neutral-200 dark:border-neutral-700 rounded-sm bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg "
                                    >
                                        <Link href="/templates/bloggify-template">View Template</Link>
                                    </Button>
                                </div>
                                {[
                                    {
                                        alt: "Deployment dashboard screenshot",
                                        src: "/products/bloggify.png",
                                    },
                                    {
                                        alt: "Integrations and analytics screenshot",
                                        src: "/products/bloggify1.png",
                                    },
                                    {
                                        alt: "Pricing page screenshot",
                                        src: "/products/bloggify2.png",
                                    },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                                        className="group relative rounded-xl  backdrop-blur-sm"
                                    >
                                        <div className="overflow-hidden rounded-xl">
                                            <Image
                                                src={item.src}
                                                alt={item.alt}
                                                width={1000}
                                                height={500}
                                                className=" aspect-[16/10] border border-neutral-900 rounded-xl transition-transform duration-300 ease-out "
                                                priority={i === 0}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative text-neutral-900 dark:text-neutral-50 border-b border-neutral-800 py-20"
                    >
                        <div className="mx-auto max-w-8xl px-6">
                            <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">
                                {/* Left Text Block */}
                                <div className="max-w-3xl space-y-4">
                                    <h1 className="text-xl font-semibold sm:text-4xl">AI Agent</h1>
                                    <p className="text-zinc-400 max-w-[80%] text-[15px]">
                                        A simple, clean, modern and minimalistic AI agent template for startups.
                                        Filled with microinteractions to keep your users engaged.
                                    </p>
                                    <Button
                                        asChild
                                        className="pointer-events-auto  mt-3 hover:bg-background border-1 border-neutral-200 dark:border-neutral-700 rounded-sm bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg "
                                    >
                                        <Link href="/templates/ai-agent">View Template</Link>
                                    </Button>
                                </div>
                                {[
                                    {
                                        alt: "Deployment dashboard screenshot",
                                        src: "/products/aiagent.png",
                                    },
                                    {
                                        alt: "Integrations and analytics screenshot",
                                        src: "/products/aiagent1.png",
                                    },
                                    {
                                        alt: "Pricing page screenshot",
                                        src: "/products/aiagent2.png",
                                    },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                                        className="group relative rounded-xl  backdrop-blur-sm"
                                    >
                                        <div className="overflow-hidden rounded-xl">
                                            <Image
                                                src={item.src}
                                                alt={item.alt}
                                                width={560}
                                                height={320}
                                                className="w-full aspect-[16/10] rounded-xl border border-neutral-900 transition-transform duration-300 "
                                                priority={i === 0}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                    <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative text-neutral-900 dark:text-neutral-50 py-20"
                    >
                        <div className="mx-auto max-w-8xl px-6">
                            <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">
                                <div className="max-w-3xl space-y-4">
                                    <h1 className="text-xl font-semibold sm:text-4xl">Pheonix Portfolio</h1>
                                    <p className="text-zinc-400 max-w-[80%]  text-[15px]">
                                        A simple, clean, modern and minimalistic blog template for startups.
                                        Filled with microinteractions to keep your users engaged.
                                    </p>
                                    <Button
                                        asChild
                                        className="pointer-events-auto mt-2 rounded-sm border-1 border-neutral-200 dark:border-neutral-700 bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg hover:bg-background "
                                    >
                                        <Link href="/templates/Simple-portfolio">View Template</Link>
                                    </Button>
                                </div>
                                {[
                                    {
                                        alt: "Deployment dashboard screenshot",
                                        src: "/products/pheonix.png",
                                    },
                                    {
                                        alt: "Integrations and analytics screenshot",
                                        src: "/products/pheonix1.png",
                                    },
                                    {
                                        alt: "Pricing page screenshot",
                                        src: "/products/pheonix2.png",
                                    },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                                        className="group relative rounded-xl backdrop-blur-sm"
                                    >
                                        <div className="overflow-hidden rounded-xl">
                                            <Image
                                                src={item.src}
                                                alt={item.alt}
                                                width={560}
                                                height={320}
                                                className="w-full aspect-[16/10] border border-neutral-900 rounded-xl transition-transform duration-300 ease-out "
                                                priority={i === 0}
                                            />
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                    <div className="text-center relative z-10">
                        <Link href={"/templates"}>
                            <Button
                                variant="secondary"
                                size="lg"
                                className="group ring-2 ring-neutral-300/40 dark:ring-white/10 w-50 items-center gap-3 text-nowrap rounded-sm bg-background py-[10px] pl-3 pr-2 text-[0.9rem] text-sm text-neutral-800 dark:text-neutral-200 transition-all duration-300 hover:bg-neutral-900/[1.98] "
                            >
                                Show more
                                <div className="relative overflow-hidden font-medium">
                                    <span className="invisible">
                                        <ChevronRightIcon size={14} />
                                    </span>
                                    <span className="absolute left-0 top-0.5 text-neutral-800   dark:text-neutral-200 transition-transform duration-300 ease-in-out hover:duration-150 group-hover:translate-x-full hover:text-black dark:group-hover:text-white">
                                        <ChevronRightIcon size={14} />
                                    </span>
                                    <span className="absolute left-0 top-0.5 -translate-x-full text-neutral-800 dark:text-neutral-100 transition-transform duration-300 ease-in-out hover:duration-150 group-hover:translate-x-0 hover:text-black dark:group-hover:text-white">
                                        <ChevronRightIcon size={14} />
                                    </span>
                                </div>
                            </Button>
                        </Link>
                    </div>
                </section>

                <div className="min-h-screen max-w-8xl mt-12 bg-neutral-900/[1.98] mr-8 ml-8 text-white">
                    <div className="container mx-auto px-4 py-16">
                        <div className="relative  z-10   mb-12">
                            <h1 className="text-4xl font-bold mb-4">
                                <span className=" text-neutral-900 dark:text-neutral-50 font-semibold">Component Packs</span>
                            </h1>
                            <p className="text-neutral-600 dark:text-neutral-400">

                                A growing collection of building blocks for your website.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            {componentPacks.map((pack) => (
                                <ComponentPackCard key={pack.id} {...pack} />
                            ))}
                        </div>
                        {/* <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-background via-background/50 to-transparent" /> */}


                    </div>
                </div>
                <div className="relative z-10">
                    <div className="h-150 mt-30">

                        <Cta />
                    </div>
                    <Footer />
                </div>
            </main>
        </div>
    )
}

// Component packs are curated sets of reusable UI blocks designed to help developers build modern websites faster.
// Each pack focuses on a specific section or pattern, such as hero sections, footers, pricing tables, FAQs, bento grids, and CTAs.
// These packs feature clean design, subtle micro-interactions, and minimal animations to enhance user experience.
// They are ideal for startups, SaaS products, portfolios, and landing pages, providing flexibility and customization out of the box.
// Component packs are curated sets of reusable UI blocks for modern websites.
// Each pack focuses on a specific section or pattern, featuring clean design, subtle micro-interactions, and minimal animations.
// Ideal for startups, SaaS products, portfolios, and landing pages, these packs provide flexibility and easy customization.
const componentPacks = [
    // Curated packs of reusable UI blocks for modern websites, each focused on a specific section or pattern.
    // These packs help developers build faster with clean design, micro-interactions, and easy customization.
    {
        id: "hero-sections",
        title: "Hero Sections",
        description: "A collection of hero sections that are modern and stand out with micro interactions and minimal animations",
        componentCount: 9,
        originalPrice: 18,
        currentPrice: 12,
        previewImage: "/products/aiagent.png",
        href: "/components/herosections",
    },
    {
        id: "footers",
        title: "Footers",
        description: "A collection of logo clouds with micro interactions and minimal animations",
        componentCount: 3,
        originalPrice: 15,
        currentPrice: 10,
        previewImage: "/others/footers.png",
        href: "/components/footers",
    },
    {
        id: "pricing-sections",
        title: "Pricing Sections",
        description: "A set of feature sections ranging from bento grids to simple layouts",
        componentCount: 4,
        originalPrice: 14,
        currentPrice: 9,
        previewImage: "/others/pricing.png",
        href: "/components/pricing",
    },
    {
        id: "faqs",
        title: "FAQs",
        description: "FAQ sections with interactive elements and clean design with subtle animations.",
        componentCount: 6,
        originalPrice: 15,
        currentPrice: 9,
        previewImage: "/others/faqs.png",
        href: "/components/faqs",
    },
    {
        id: "bento-grids",
        title: "Bento Grids",
        description: "A set of bento grids for unique layouts with micro interactions and minimal animations",
        componentCount: 3,
        originalPrice: 18,
        currentPrice: 12,
        previewImage: "/others/bentogrid.png",
        href: "/components/bentogrids",
    },
    {
        id: "cta",
        title: "CTAs",
        description: "Engaging sections to encourage user interaction and conversions with micro interactions and minimal animations",
        componentCount: 2,
        originalPrice: 15,
        currentPrice: 9,
        previewImage: "/others/cta.png",
        href: "/components/cta",
    },
]
