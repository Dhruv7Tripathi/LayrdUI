import React from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandReact,
  IconBrandTailwind,
} from "@tabler/icons-react";
import { Tags, TagItem } from "@/components/ui/tags";

const techs = [
  { name: 'NextJS', logo: <IconBrandNextjs size={28} /> },
  { name: 'React', logo: <IconBrandReact size={28} /> },
  { name: 'Tailwind', logo: <IconBrandTailwind size={28} /> },
  { name: 'NodeJS', logo: <IconBrandNodejs size={28} /> }
]


export default function Templates() {
  return (
    <div className='mr-12'>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className=" bg-gradient-radial from-gray-200/20 border-b via-gray-100/10 to-transparent"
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

            {/* Image */}
            <div className="flex-1 lg:w-1/2">
              <video
                src="/Syntex.mp4"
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
        className=" bg-gradient-radial from-gray-200/20 border-b via-gray-100/10 to-transparent"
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

            {/* Image */}
            <div className="flex-1 lg:w-1/2">
              <video
                src="/temp1.mp4"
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
        className=" bg-gradient-radial border-b from-gray-200/20 via-gray-100/10 to-transparent"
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
                src="/temp2.mp4"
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
                src="/temp3.mp4"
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
    </div>
  )
}

