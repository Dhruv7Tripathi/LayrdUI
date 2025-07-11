import React from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { IconBrandNextjs, IconBrandReact, IconBrandTypescript, IconBrandTailwind } from "@tabler/icons-react"
import { motion } from "framer-motion"
export default function Templates() {
  return (
    <div>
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
              <span className="text-sm font-serif mt-2 text-indigo-600">Template</span>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Portfolio</h1>
              <p className="text-muted-foreground">
                A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
                work.
              </p>
              <div>
                <Button asChild variant="outline" className="mt-4">
                  <Link href="https://portfolio-temp-seven-alpha.vercel.app/">Live Preview</Link>
                </Button>
                <Button asChild variant="default" className="mt-4 ml-2">
                  <Link href={"/LayrdUI.zip"}>
                    Download</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
                {[
                  { icon: IconBrandNextjs },
                  { icon: IconBrandReact },
                  { icon: IconBrandTypescript },
                  { icon: IconBrandTailwind },
                ].map((tech, index) => (
                  <div
                    // key={tech.name}
                    key={index}
                    className="flex flex-col sm:flex-row items-center sm:gap-2 cursor-pointer"
                  >
                    <tech.icon size={28} />
                    {/* <span className="text-xs sm:text-sm font-medium">{tech.name}</span> */}
                  </div>
                ))}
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
        className=" bg-gradient-radial from-gray-200/20 via-gray-100/10 to-transparent"
      >
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

            <div className="flex-1 lg:w-1/2 space-y-6">
              <span className="text-sm font-serif mt-2 text-indigo-600">Template</span>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Portfolio</h1>
              <p className="text-muted-foreground">
                A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
                work.
              </p>
              <div>
                <Button asChild variant="outline" className="mt-4">
                  <Link href="https://portfolio-temp-seven-alpha.vercel.app/">Live Preview</Link>
                </Button>
                <Button asChild variant="default" className="mt-4 ml-2">
                  <Link href={"/LayrdUI.zip"}>
                    Download</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
                {[
                  { icon: IconBrandNextjs },
                  { icon: IconBrandReact },
                  { icon: IconBrandTypescript },
                  { icon: IconBrandTailwind },
                ].map((tech, index) => (
                  <div
                    // key={tech.name}
                    key={index}
                    className="flex flex-col sm:flex-row items-center sm:gap-2 cursor-pointer"
                  >
                    <tech.icon size={28} />
                    {/* <span className="text-xs sm:text-sm font-medium">{tech.name}</span> */}
                  </div>
                ))}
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
    </div>
  )
}

