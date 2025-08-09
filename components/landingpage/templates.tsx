// import React from 'react'
// import Link from 'next/link'
// import { Button } from "@/components/ui/button"
// import { motion } from "framer-motion"
// import {
//   IconBrandNextjs,
//   IconBrandReact,
//   IconBrandTailwind,
//   IconBrandTypescript
// } from "@tabler/icons-react";
// import { Tags, TagItem } from "@/components/ui/tags";

// const techs = [
//   { name: 'NextJS', logo: <IconBrandNextjs size={28} /> },
//   { name: 'React', logo: <IconBrandReact size={28} /> },
//   { name: 'Tailwind', logo: <IconBrandTailwind size={28} /> },
//   { name: 'Typescript', logo: <IconBrandTypescript size={28} /> }
// ]


// export default function Templates() {
//   return (
//     <div className='mr-12 overflow-hidden'>
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, margin: "-100px" }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className=" bg-gradient-radial from-gray-200/20 border-b via-gray-100/10 to-transparent"
//       >
//         <div className="max-w-7xl py-16 mx-auto px-6 ">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

//             <div className="flex-1 lg:w-1/2 space-y-6">
//               <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Saas Template</h1>
//               <p className="text-muted-foreground">
//                 A modern software as a service template built with Next.js, TypeScript, and Tailwind CSS. Ideal for launching your SaaS product quickly and efficiently.
//               </p>
//               <div>
//                 <Button asChild variant="outline" className="mt-4">
//                   <Link href="https://layrd-ui-syntax.vercel.app//">Live Preview</Link>
//                 </Button>
//                 <Button asChild variant="default" className="mt-4 ml-2">
//                   <Link href={"/Syntax.zip"}>
//                     Download</Link>
//                 </Button>
//               </div>
//               <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
//                 <Tags overlap={true}>
//                   {techs.map((tech, index) => (
//                     <TagItem
//                       key={index}
//                       item={tech}
//                     />
//                   ))}
//                 </Tags>
//               </div>
//             </div>
//             <div className="flex-1 lg:w-1/2">
//               <video
//                 src="/videos/Syntax.mp4"
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 className="w-full rounded-xl shadow-lg"
//                 poster="/temp1.jpg"
//               />
//             </div>
//           </div>
//         </div>
//       </motion.section>
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, margin: "-100px" }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className=" bg-gradient-radial from-gray-200/20 border-b via-gray-100/10 to-transparent"
//       >
//         <div className="max-w-7xl py-16 mx-auto px-6 ">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

//             <div className="flex-1 lg:w-1/2 space-y-6">
//               <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Minimal Portfolio</h1>
//               <p className="text-muted-foreground">
//                 A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
//                 work.
//               </p>
//               <div>
//                 <Button asChild variant="outline" className="mt-4">
//                   <Link href="https://portfolio-temp-seven-alpha.vercel.app/">Live Preview</Link>
//                 </Button>
//                 <Button asChild variant="default" className="mt-4 ml-2">
//                   <Link href={"/temp1.zip"}>
//                     Download</Link>
//                 </Button>
//               </div>
//               <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
//                 <Tags overlap={true}>
//                   {techs.map((tech, index) => (
//                     <TagItem
//                       key={index}
//                       item={tech}
//                     />
//                   ))}
//                 </Tags>
//               </div>
//             </div>
//             <div className="flex-1 lg:w-1/2">
//               <video
//                 src="/videos/temp1.mp4"
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 className="w-full rounded-xl shadow-lg"
//                 poster="/temp1.jpg"
//               />
//             </div>
//           </div>
//         </div>
//       </motion.section>
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, margin: "-100px" }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className=" bg-gradient-radial border-b from-gray-200/20 via-gray-100/10 to-transparent"
//       >
//         <div className="max-w-7xl mx-auto px-6 py-24">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

//             <div className="flex-1 lg:w-1/2 space-y-6">
//               <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Sidefolio</h1>
//               <p className="text-muted-foreground">
//                 A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
//                 work.
//               </p>
//               <div>
//                 <Button asChild variant="outline" className="mt-4">
//                   <Link href="https://sidefolio-temp.vercel.app/">Live Preview</Link>
//                 </Button>
//                 <Button asChild variant="default" className="mt-4 ml-2">
//                   <Link href={"/sidefolio-temp.zip"}>
//                     Download</Link>
//                 </Button>
//               </div>
//               <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
//                 <Tags overlap={true}>
//                   {techs.map((tech, index) => (
//                     <TagItem
//                       key={index}
//                       item={tech}
//                     />
//                   ))}
//                 </Tags>
//               </div>
//             </div>

//             {/* Image */}
//             <div className="flex-1 lg:w-1/2">
//               <video
//                 src="/videos/temp2.mp4"
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 className="w-full rounded-xl shadow-lg"
//                 poster="/temp1.jpg"
//               />
//             </div>
//           </div>
//         </div>
//       </motion.section>
//       <motion.section
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, margin: "-100px" }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//         className=" bg-gradient-radial from-gray-200/20 via-gray-100/10 to-transparent"
//       >
//         <div className="max-w-7xl mx-auto px-6 py-24">
//           <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

//             <div className="flex-1 lg:w-1/2 space-y-6">
//               <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Simple Portfolio</h1>
//               <p className="text-muted-foreground">
//                 A modern portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for showcasing your
//                 work.
//               </p>
//               <div>
//                 <Button asChild variant="outline" className="mt-4">
//                   <Link href="https://animatedportfolio-nu.vercel.app/">Live Preview</Link>
//                 </Button>
//                 <Button asChild variant="default" className="mt-4 ml-2">
//                   <Link href={"/Animated-portfolio.zip"}>
//                     Download</Link>
//                 </Button>
//               </div>
//               <div className="flex flex-wrap items-center gap-2 sm:gap-2 lg:gap-2 opacity-60">
//                 <Tags overlap={true}>
//                   {techs.map((tech, index) => (
//                     <TagItem
//                       key={index}
//                       item={tech}
//                     />
//                   ))}
//                 </Tags>
//               </div>
//             </div>

//             {/* Image */}
//             <div className="flex-1 lg:w-1/2">
//               <video
//                 src="/videos/temp3.mp4"
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 className="w-full rounded-xl shadow-lg"
//                 poster="/temp1.jpg"
//               />
//             </div>
//           </div>
//         </div>
//       </motion.section>
//     </div>
//   )
// }

import React from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Image from 'next/image'

export default function Templates() {
  return (
    <div className='mr-12 overflow-hidden space-y-6'>
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative bg-black text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-black shadow-lg hover:bg-zinc-200"
          >
            <Link href="https://ai-agentlayrdui.vercel.app/">Live Preview</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-bold sm:text-4xl">AI Agent </h1>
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
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative rounded-2xl bg-zinc-900/30 p-2 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" />
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full rounded-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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
        className="relative bg-black text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-black shadow-lg hover:bg-zinc-200"
          >
            <Link href="https://layrd-ui-syntax.vercel.app/">Live Preview</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-bold sm:text-4xl">Startup Landing Page Template</h1>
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
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative rounded-2xl bg-zinc-900/30 p-2 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" />
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full rounded-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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
        className="relative bg-black text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-black shadow-lg hover:bg-zinc-200"
          >
            <Link href="https://quizzer-template.vercel.app/">Live Preview</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-bold sm:text-4xl">Quizzer Template</h1>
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
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative rounded-2xl bg-zinc-900/30 p-2 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" />
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full rounded-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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
        className="relative bg-black text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-black shadow-lg hover:bg-zinc-200"
          >
            <Link href="https://layrd-ui-syntax.vercel.app/">Live Preview</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-bold sm:text-4xl">Pheonix Portfolio</h1>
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
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative rounded-2xl bg-zinc-900/30 p-2 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" />
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full rounded-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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
        className="relative bg-black text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-black shadow-lg hover:bg-zinc-200"
          >
            <Link href="https://sidefolio-temp.vercel.app/">Live Preview</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-bold sm:text-4xl">Sidefolio</h1>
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
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative rounded-2xl bg-zinc-900/30 p-2 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" />
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full rounded-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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
        className="relative bg-black text-white py-6"
      >
        <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
          <Button
            asChild
            className="pointer-events-auto rounded-full bg-white px-5 py-2 text-sm font-medium text-black shadow-lg hover:bg-zinc-200"
          >
            <Link href="https://animatedportfolio-nu.vercel.app/">Live Preview</Link>
          </Button>
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-2xl font-bold sm:text-4xl">Simple Portfolio</h1>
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
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative rounded-2xl bg-zinc-900/30 p-2 ring-1 ring-white/10 backdrop-blur-sm"
              >
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]" />
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    width={560}
                    height={320}
                    className="h-auto w-full rounded-xl object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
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

