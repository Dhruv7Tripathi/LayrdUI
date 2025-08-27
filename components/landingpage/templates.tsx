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
        className="relative border-b border-t border-neutral-800 text-neutral-900 dark:text-neutral-50 py-14 mb-12"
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
        className="relative text-neutral-900 dark:text-neutral-50 border-b border-neutral-800 py-14 mb-12"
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
        className="relative text-neutral-900 dark:text-neutral-50 border-b border-neutral-800 py-14 mb-12"
      >
        <div className="mx-auto max-w-8xl px-6">
          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">
            {/* Left Text Block */}
            <div className="max-w-3xl space-y-4">
              <h1 className="text-xl font-semibold sm:text-4xl">SaaS Template</h1>
              <p className="text-zinc-400 max-w-[80%] text-[15px]">
                A simple, clean, modern and minimalistic AI agent template for startups.
                Filled with microinteractions to keep your users engaged.
              </p>
              <Button
                asChild
                className="pointer-events-auto  mt-3 hover:bg-background border-1 border-neutral-200 dark:border-neutral-700 rounded-sm bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg "
              >
                <Link href="/templates/saas-template">View Template</Link>
              </Button>
            </div>
            {[
              {
                alt: "Deployment dashboard screenshot",
                src: "/products/syntax.png",
              },
              {
                alt: "Integrations and analytics screenshot",
                src: "/products/syntax1.png",
              },
              {
                alt: "Pricing page screenshot",
                src: "/products/syntax2.png",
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
        className="relative text-neutral-900 dark:text-neutral-50 border-b border-neutral-800 py-14 mb-12"
      >
        <div className="mx-auto max-w-8xl px-6">
          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">
            {/* Left Text Block */}
            <div className="max-w-3xl space-y-4">
              <h1 className="text-xl font-semibold sm:text-4xl">Quizzer Template</h1>
              <p className="text-zinc-400 max-w-[80%] text-[15px]">
                A simple, clean, modern and minimalistic AI agent template for startups.
                Filled with microinteractions to keep your users engaged.
              </p>
              <Button
                asChild
                className="pointer-events-auto  mt-3 hover:bg-background border-1 border-neutral-200 dark:border-neutral-700 rounded-sm bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg "
              >
                <Link href="/templates/quizzer-template">View Template</Link>
              </Button>
            </div>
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
        className="relative text-neutral-900 border-b dark:text-neutral-50 py-14 mb-12"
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
                <Link href="/templates/pheonix-portfolio">View Template</Link>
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
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative text-neutral-900 border-b dark:text-neutral-50 py-14 mb-12"
      >
        <div className="mx-auto max-w-8xl px-6">
          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-xl font-semibold sm:text-4xl">Dhruvv Portfolio</h1>
              <p className="text-zinc-400 max-w-[80%]  text-[15px]">
                A simple, clean, modern and minimalistic blog template for startups.
                Filled with microinteractions to keep your users engaged.
              </p>
              <Button
                asChild
                className="pointer-events-auto mt-2 rounded-sm border-1 border-neutral-200 dark:border-neutral-700 bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg hover:bg-background "
              >
                <Link href="/templates/dhruv-portfolio">View Template</Link>
              </Button>
            </div>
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
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative text-neutral-900 border-b dark:text-neutral-50 py-14 mb-12"
      >
        <div className="mx-auto max-w-8xl px-6">
          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-xl font-semibold sm:text-4xl">Simple Portfolio</h1>
              <p className="text-zinc-400 max-w-[80%]  text-[15px]">
                A simple, clean, modern and minimalistic blog template for startups.
                Filled with microinteractions to keep your users engaged.
              </p>
              <Button
                asChild
                className="pointer-events-auto mt-2 rounded-sm border-1 border-neutral-200 dark:border-neutral-700 bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg hover:bg-background "
              >
                <Link href="/templates/simple-portfolio">View Template</Link>
              </Button>
            </div>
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
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative text-neutral-900  dark:text-neutral-50 py-14 mb-12"
      >
        <div className="mx-auto max-w-8xl px-6">
          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-4">
            <div className="max-w-3xl space-y-4">
              <h1 className="text-xl font-semibold sm:text-4xl">Sidefolio</h1>
              <p className="text-zinc-400 max-w-[80%]  text-[15px]">
                A simple, clean, modern and minimalistic blog template for startups.
                Filled with microinteractions to keep your users engaged.
              </p>
              <Button
                asChild
                className="pointer-events-auto mt-2 rounded-sm border-1 border-neutral-200 dark:border-neutral-700 bg-background px-5 py-2 text-sm font-medium text-neutral-900 dark:text-neutral-50 shadow-lg hover:bg-background "
              >
                <Link href="/templates/sidefolio">View Template</Link>
              </Button>
            </div>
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

    </div>
  )
}

