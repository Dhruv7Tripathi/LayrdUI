import React from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from 'next/image'

export default function Templates() {
  return (
    <div className='dark:bg-black bg-white overflow-hidden space-y-10'>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm ring-2 ring-white dark:ring-white/10 bg-background px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/bloggify-template">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">Bloggify</h1>
            <p className="text-zinc-400 sm:text-lg">
              A simple, clean, modern and minimalistic blog template for startups.
              <br className="hidden sm:block" />
              Filled with microinteractions to keep your users engaged.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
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
                className="group relative rounded-xl bg-black p-2  backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xs">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto aspect-[16/10] w-full  rounded-xs object-cover transition-transform duration-300 ease-out "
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
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm ring-2 dark:ring-white/10 bg-background px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/ai-agent">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">AI Agent </h1>
            <p className="text-zinc-400 sm:text-lg">
              A simple, clean, modern and minimalistic AI Agent template for startups.
              <br className="hidden sm:block" />
              Filled with microinteractions to keep your users engaged.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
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
                className="group relative rounded-xl bg-black p-2   backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto aspect-[16/10] w-full rounded-xs object-cover transition-transform duration-300 ease-out "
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
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm bg-background ring-2 ring-white/10 px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/saas-template">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">Startup Landing Page Template</h1>
            <p className="text-zinc-400 sm:text-lg">
              A simple, clean, modern and minimalistic landing page template for startups.
              <br className="hidden sm:block" />
              Filled with microinteractions to keep your users engaged.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
            {[
              {
                alt: "Deployment dashboard screenshot",
                src: "/products/Syntax.png",
              },
              {
                alt: "Integrations and analytics screenshot",
                src: "/products/Syntax1.png",
              },
              {
                alt: "Pricing page screenshot",
                src: "/products/Syntax2.png",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                className="group relative rounded-xl bg-black p-2  backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto aspect-[16/10] w-full rounded-xs object-cover transition-transform duration-300 ease-out "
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
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm bg-background ring-2 ring-white/10 px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/quizzer-template">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">Quizzer Template</h1>
            <p className="text-zinc-400 sm:text-lg">
              A simple, clean, modern and minimalistic landing page template for startups.
              <br className="hidden sm:block" />
              Filled with microinteractions to keep your users engaged.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
            {[
              {
                alt: "Deployment dashboard screenshot",
                src: "/products/quizzer.png",
              },
              {
                alt: "Integrations and analytics screenshot",
                src: "/products/quizzer1.png",
              },
              {
                alt: "Pricing page screenshot",
                src: "/products/quizzer2.png",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                className="group relative rounded-xl bg-black p-2  backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full aspect-[16/10] rounded-xs object-cover transition-transform duration-300 ease-out"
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
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm bg-background ring-2 ring-white/10 px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/pheonix-portfolio">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">Pheonix Portfolio</h1>
            <p className="text-zinc-400 sm:text-lg">
              A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
              work.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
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

                className="group relative rounded-xl bg-black p-2  backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto aspect-[16/10] w-full rounded-xs object-cover transition-transform duration-300 ease-out "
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
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm bg-background ring-2 ring-white/10 px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/dhruv-portfolio">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">Portfolio</h1>
            <p className="text-zinc-400 sm:text-lg">
              A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
              work.
              <br className="hidden sm:block" />
              Filled with microinteractions to keep your users engaged.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
            {[
              {
                alt: "Deployment dashboard screenshot",
                src: "/products/dhruv.png",
              },
              {
                alt: "Integrations and analytics screenshot",
                src: "/products/dhruv1.png",
              },
              {
                alt: "Pricing page screenshot",
                src: "/products/dhruv2.png",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                className="group relative rounded-xl bg-black p-2  backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-300 ease-out "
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
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm bg-background ring-2 ring-white/10 px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/simple-portfolio">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">Simple Portfolio</h1>
            <p className="text-zinc-400 sm:text-lg">
              A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
              work.
              <br className="hidden sm:block" />
              Filled with microinteractions to keep your users engaged.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
            {[
              {
                alt: "Deployment dashboard screenshot",
                src: "/products/animatedportfolio.png",
              },
              {
                alt: "Integrations and analytics screenshot",
                src: "/products/animatedportfolio1.png",
              },
              {
                alt: "Pricing page screenshot",
                src: "/products/animatedportfolio2.png",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                className="group relative rounded-xl bg-black p-2  backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-300 ease-out "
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
        className="relative dark:bg-black bg-white text-black  dark:text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-sm bg-background ring-2 ring-white/10 px-5 py-2 text-sm font-medium text-neutral-950 dark:text-neutral-50 shadow-lg hover:bg-background"
          >
            <Link href="/templates/sidefolio">View Template</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-8xl border-b pb-12 px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-semibold sm:text-4xl">Sidefolio</h1>
            <p className="text-zinc-400 sm:text-lg">
              A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
              work.
              <br className="hidden sm:block" />
              Filled with microinteractions to keep your users engaged.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
            {[
              {
                alt: "Deployment dashboard screenshot",
                src: "/products/sidefolio.png",
              },
              {
                alt: "Integrations and analytics screenshot",
                src: "/products/sidefolio1.png",
              },
              {
                alt: "Pricing page screenshot",
                src: "/products/sidefolio2.png",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.15 * i, duration: 0.6, ease: "easeOut" }}
                className="group relative rounded-xl bg-white dark:bg-black p-2  backdrop-blur-sm"
              >
                {/* <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" /> */}
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full aspect-[16/10] object-cover transition-transform duration-300 ease-out "
                    priority={i === 0}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  )
}

